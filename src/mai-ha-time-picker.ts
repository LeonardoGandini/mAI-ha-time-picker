import { html, LitElement, nothing, PropertyValues, TemplateResult } from 'lit';
import { classMap } from 'lit/directives/class-map.js';
import { live } from 'lit/directives/live.js';
import { ActionConfig, CardConfig, ControlStyle, ResolvedConfig, resolveConfig, Unit, UNITS } from './config';
import { contrastText } from './colors';
import { icon, ICONS } from './icons';
import { cardStyles } from './styles';
import {
  displayUnit,
  formatTime,
  HMS,
  isPM,
  parseEntityTime,
  sameTime,
  setPeriod,
  setUnit,
  Step,
  stepTime,
  unitRange,
} from './time';
import { VERSION } from './version';
import './editor';

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface Hass {
  states: Record<string, HassEntity>;
  callService(domain: string, service: string, data: Record<string, unknown>): Promise<unknown>;
  config?: { version?: string };
  formatEntityName?: (stateObj: HassEntity, name: unknown) => string;
}

const CARD_TAG = 'mai-ha-time-picker';
const UNIT_NAMES: Record<Unit, string> = { hour: 'hours', minute: 'minutes', second: 'seconds' };

/** Debounce used while a value keeps moving (hold-to-repeat, wheel scrolling, dragging). */
const MOVING_DELAY = 500;
/** How long to keep showing the local value if Home Assistant never confirms it. */
const PENDING_TIMEOUT = 4000;
const HOLD_TIME = 500;
/** Smallest and largest fit scale. Below the minimum the card clips rather than overlapping others. */
const MIN_SCALE = 0.45;
const MAX_FILL_SCALE = 3;

interface Drag {
  unit: Unit;
  pointerId: number;
  origin: number;
  anchor: number;
  size: number;
  horizontal: boolean;
  moved: boolean;
  target: EventTarget | null;
}

function atLeastVersion(hass: Hass, major: number, minor: number): boolean {
  const [maj, min] = (hass.config?.version ?? '').split('.').map(Number);
  return maj > major || (maj === major && min >= minor);
}

export class MaiHaTimePicker extends LitElement {
  static styles = cardStyles;

  static properties = {
    hass: { attribute: false },
    _config: { state: true },
    _pending: { state: true },
    _dragOffset: { state: true },
    _dragUnit: { state: true },
  };

  declare hass?: Hass;
  declare private _config?: ResolvedConfig;
  declare private _pending?: HMS;
  declare private _dragOffset: number;
  declare private _dragUnit?: Unit;

  private commitTimer?: number;
  private pendingTimer?: number;
  private inFlight = 0;
  private repeatTimer?: number;
  private repeated = false;
  private holdTimer?: number;
  private held = false;
  private wheelAcc = 0;
  private drag?: Drag;
  private scale = 1;
  private resizeObserver?: ResizeObserver;
  private observed: Element[] = [];
  private fitFrame?: number;
  /** Height the fields were last squeezed into, so a fixed-height card doesn't bounce between sizes. */
  private heightLimit?: number;

  constructor() {
    super();
    this._dragOffset = 0;
  }

  // ---------- Lovelace API ----------

  setConfig(config: CardConfig): void {
    this._config = resolveConfig(config);
    this.heightLimit = undefined;
  }

  getCardSize(): number {
    const c = this._config;
    if (!c) return 3;
    const header = c.header.position === 'top' || c.header.position === 'bottom' ? 1 : 0;
    if (c.layout.arrangement === 'column') return header + (c.showSeconds ? 3 : 2) + (c.hourMode === 12 ? 1 : 0);
    return header + 2;
  }

  /**
   * Sections view sizing. Height follows the content ("auto") unless you set rows in the
   * layout tab; then the fields scale down to fit. Narrow cards scale down the same way.
   */
  getGridOptions(): Record<string, unknown> {
    const c = this._config;
    const small =
      !!c &&
      c.layout.arrangement === 'row' &&
      !c.showSeconds &&
      c.hourMode === 24 &&
      c.header.position !== 'start' &&
      c.header.position !== 'end' &&
      c.labels.position !== 'start' &&
      c.labels.position !== 'end';
    return { columns: small ? 6 : 12, rows: 'auto', min_columns: 3, min_rows: 1 };
  }

  static getConfigElement(): HTMLElement {
    return document.createElement(`${CARD_TAG}-editor`);
  }

  static getStubConfig(hass: Hass): Partial<CardConfig> {
    const entity = Object.values(hass?.states ?? {}).find(
      (e) =>
        e.entity_id.startsWith('time.') ||
        (e.entity_id.startsWith('input_datetime.') && e.attributes.has_time !== false),
    );
    return { entity: entity?.entity_id ?? '' };
  }

  connectedCallback(): void {
    super.connectedCallback();
    if (typeof ResizeObserver !== 'undefined' && !this.resizeObserver) {
      this.resizeObserver = new ResizeObserver(() => this.scheduleFit());
    }
    this.observed = [];
    if (this.hasUpdated) this.observeFitTargets();
  }

  protected updated(): void {
    this.observeFitTargets();
  }

  private observeFitTargets(): void {
    const targets = ['.picker', '.fields'].map((sel) => this.renderRoot.querySelector(sel)).filter((el): el is Element => !!el);
    if (targets.length === this.observed.length && targets.every((el, i) => el === this.observed[i])) return;
    this.resizeObserver?.disconnect();
    targets.forEach((el) => this.resizeObserver?.observe(el));
    this.observed = targets;
    this.scheduleFit();
  }

  private scheduleFit(): void {
    if (this.fitFrame) return;
    this.fitFrame = requestAnimationFrame(() => {
      this.fitFrame = undefined;
      this.fit();
    });
  }

  private setScale(value: number): void {
    this.scale = value;
    if (value === 1) this.style.removeProperty('--_s');
    else this.style.setProperty('--_s', value.toFixed(4));
  }

  /**
   * Scales the fields so they fit the space the dashboard gives the card. Sizes inside
   * the fields are all multiples of --_s, so the natural size is the measured size / scale.
   */
  private fit(): void {
    const mode = this._config?.layout.fit ?? 'shrink';
    const picker = this.renderRoot.querySelector('.picker') as HTMLElement | null;
    const fields = this.renderRoot.querySelector('.fields') as HTMLElement | null;
    if (mode === 'none' || !picker || !fields || !this.isConnected) {
      if (this.scale !== 1) this.setScale(1);
      return;
    }

    const style = getComputedStyle(picker);
    const availW = picker.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availH = picker.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    if (availW <= 0) return;

    // Natural size: lay the fields out at their content width for a moment.
    const width = fields.style.width;
    fields.style.width = 'max-content';
    const naturalW = fields.offsetWidth / this.scale;
    const naturalH = fields.offsetHeight / this.scale;
    fields.style.width = width;
    if (!naturalW || !naturalH) return;

    const currentH = naturalH * this.scale;
    let fitH = Infinity;
    if (availH < currentH - 1) {
      // Taller than the card allows (fixed rows): squeeze to fit and remember that height.
      fitH = availH / naturalH;
      this.heightLimit = availH;
    } else if (this.heightLimit !== undefined && Math.abs(availH - this.heightLimit) <= 1) {
      fitH = availH / naturalH;
    } else if (availH > currentH + 1) {
      // The card is taller than the content: the height is set from outside.
      fitH = availH / naturalH;
      this.heightLimit = availH;
    } else {
      this.heightLimit = undefined;
    }

    const max = mode === 'fill' ? MAX_FILL_SCALE : 1;
    const next = Math.max(MIN_SCALE, Math.min(max, availW / naturalW, fitH));
    if (Math.abs(next - this.scale) > 0.005) this.setScale(Math.round(next * 1000) / 1000);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this.resizeObserver?.disconnect();
    this.observed = [];
    if (this.fitFrame) cancelAnimationFrame(this.fitFrame);
    this.fitFrame = undefined;
    // Send anything still waiting instead of dropping it.
    if (this.commitTimer) {
      clearTimeout(this.commitTimer);
      this.commit();
    }
    this.stopRepeat();
    clearTimeout(this.holdTimer);
  }

  // ---------- State ----------

  private get entity(): HassEntity | undefined {
    return this._config ? this.hass?.states[this._config.entity] : undefined;
  }

  private get entityTime(): HMS | null {
    const entity = this.entity;
    if (!entity || entity.state === 'unavailable' || entity.state === 'unknown') return null;
    return parseEntityTime(entity);
  }

  /** The local value while a change is on its way, otherwise the entity's value. */
  private get time(): HMS | null {
    return this._pending ?? this.entityTime;
  }

  /** Color options become --mtp-* variables on the card, so they win over theme values. */
  private applyColors(): void {
    const { raw, css } = this._config!.colors;
    const headerRaw = raw.header ?? raw.accent;
    const vars: Record<string, string | undefined> = {
      '--mtp-accent-color': css.accent,
      '--mtp-on-accent-color': raw.accent !== undefined ? contrastText(raw.accent) : undefined,
      '--mtp-value-color': css.text,
      '--mtp-header-background': css.header,
      '--mtp-header-text-color': css.header,
      '--mtp-header-color': headerRaw !== undefined ? contrastText(headerRaw) : undefined,
      '--mtp-icon-color': css.icon,
      '--mtp-control-color': css.controls,
      '--ha-card-background': css.background,
      ...this.backgroundTextVars(raw.background),
    };
    for (const [name, value] of Object.entries(vars)) {
      if (value) this.style.setProperty(name, value);
      else this.style.removeProperty(name);
    }
  }

  /** With a custom background, flip the theme's text colors so everything stays readable. */
  private backgroundTextVars(background: unknown): Record<string, string | undefined> {
    const onBg = background !== undefined ? contrastText(background) : undefined;
    const light = onBg === '#ffffff';
    return {
      '--primary-text-color': onBg ? (light ? '#f1f1f1' : '#1c1c1c') : undefined,
      '--secondary-text-color': onBg ? (light ? 'rgba(255, 255, 255, 0.62)' : 'rgba(0, 0, 0, 0.6)') : undefined,
      '--rgb-primary-text-color': onBg ? (light ? '255, 255, 255' : '0, 0, 0') : undefined,
    };
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('_config') && this._config) this.applyColors();
    // Drop the local value once Home Assistant reports it back.
    if (changed.has('hass') && this._pending && this.isSettled() && sameTime(this.entityTime ?? undefined, this._pending)) {
      this.clearPending();
    }
  }

  private isSettled(): boolean {
    return !this.commitTimer && this.inFlight === 0 && !this.drag;
  }

  private clearPending(): void {
    clearTimeout(this.pendingTimer);
    this.pendingTimer = undefined;
    this._pending = undefined;
  }

  private change(next: HMS, wait = 0): void {
    if (sameTime(next, this.time ?? undefined) && !this.commitTimer) return;
    this._pending = next;
    clearTimeout(this.pendingTimer);
    clearTimeout(this.commitTimer);
    this.commitTimer = window.setTimeout(() => this.commit(), Math.max(this._config?.delay ?? 0, wait));
  }

  private commit(): void {
    this.commitTimer = undefined;
    const value = this._pending;
    const entity = this.entity;
    if (!value || !entity || !this.hass) return;

    const isTimeEntity = entity.entity_id.startsWith('time.');
    this.inFlight++;
    this.hass
      .callService(isTimeEntity ? 'time' : 'input_datetime', isTimeEntity ? 'set_value' : 'set_datetime', {
        entity_id: entity.entity_id,
        time: formatTime(value),
      })
      .catch((err: unknown) => {
        console.error(`${CARD_TAG}: could not set ${entity.entity_id}`, err);
        // Fall back to the entity's real value unless a newer change is already queued.
        if (!this.commitTimer && !this.drag) this.clearPending();
      })
      .finally(() => {
        this.inFlight--;
        if (!this._pending || !this.isSettled()) return;
        if (sameTime(this.entityTime ?? undefined, this._pending)) {
          this.clearPending();
        } else {
          this.pendingTimer = window.setTimeout(() => this.clearPending(), PENDING_TIMEOUT);
        }
      });
  }

  private step(unit: Unit, dir: Step, wait = 0, animate = false): void {
    const c = this._config;
    const t = this.time;
    if (!c || !t) return;
    this.change(stepTime(t, unit, dir, c.steps[unit], c.linkValues), wait);
    if (animate && c.controls.style[unit] === 'wheel') this.animateWheel(unit, dir);
  }

  // ---------- Header and actions ----------

  private get hasHeaderAction(): boolean {
    const c = this._config!;
    return c.tapAction.action !== 'none' || c.holdAction.action !== 'none';
  }

  private computeName(entity: HassEntity): string {
    const name = this._config!.name;
    const hass = this.hass!;
    // Structured names (and composed registry names) need HA 2026.4+.
    if (typeof hass.formatEntityName === 'function' && atLeastVersion(hass, 2026, 4)) {
      try {
        return hass.formatEntityName(entity, name);
      } catch {
        // fall through to the plain name
      }
    }
    if (typeof name === 'string') return name;
    return String(entity.attributes.friendly_name ?? entity.entity_id);
  }

  private runAction(kind: 'tap' | 'hold'): void {
    const c = this._config!;
    const action: ActionConfig = kind === 'tap' ? c.tapAction : c.holdAction;
    if (!action || action.action === 'none') return;
    if (action.action === 'more-info') {
      this.fire('hass-more-info', { entityId: (action.entity as string) ?? c.entity });
      return;
    }
    this.fire('hass-action', {
      config: { entity: c.entity, tap_action: c.tapAction, hold_action: c.holdAction },
      action: kind,
    });
  }

  private fire(type: string, detail: unknown): void {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  private onHeaderPointerDown(ev: PointerEvent): void {
    if (ev.button !== 0) return;
    this.held = false;
    if (this._config!.holdAction.action === 'none') return;
    clearTimeout(this.holdTimer);
    this.holdTimer = window.setTimeout(() => {
      this.held = true;
      this.runAction('hold');
    }, HOLD_TIME);
  }

  private onHeaderPointerUp(): void {
    clearTimeout(this.holdTimer);
  }

  private onHeaderClick(): void {
    if (this.held) {
      this.held = false;
      return;
    }
    this.runAction('tap');
  }

  private onHeaderKey(ev: KeyboardEvent): void {
    if (ev.key === 'Enter' || ev.key === ' ') {
      ev.preventDefault();
      this.runAction('tap');
    }
  }

  // ---------- Step buttons (with hold to repeat) ----------

  private onStepPointerDown(ev: PointerEvent, unit: Unit, dir: Step): void {
    if (ev.button !== 0) return;
    this.stopRepeat();
    this.repeated = false;
    this.repeatTimer = window.setTimeout(() => {
      this.repeatTimer = window.setInterval(() => {
        this.repeated = true;
        this.step(unit, dir, MOVING_DELAY);
      }, 90);
    }, 450);
  }

  private stopRepeat(): void {
    clearTimeout(this.repeatTimer);
    clearInterval(this.repeatTimer);
    this.repeatTimer = undefined;
  }

  private onStepClick(unit: Unit, dir: Step): void {
    if (this.repeated) {
      this.repeated = false;
      return;
    }
    this.step(unit, dir);
  }

  // ---------- Value input ----------

  private onValueChange(unit: Unit, ev: Event): void {
    const input = ev.target as HTMLInputElement;
    const t = this.time;
    const next = t ? setUnit(t, unit, input.value, this._config!.hourMode) : null;
    if (next) {
      this.change(next);
    } else if (t) {
      input.value = displayUnit(t, unit, this._config!.hourMode);
    }
  }

  private onValueKey(unit: Unit, ev: KeyboardEvent): void {
    if (ev.key === 'ArrowUp' || ev.key === 'ArrowDown') {
      ev.preventDefault();
      this.step(unit, ev.key === 'ArrowUp' ? 1 : -1, MOVING_DELAY);
    } else if (ev.key === 'Enter') {
      (ev.target as HTMLInputElement).blur();
    }
  }

  /** Mouse wheel over a focused value, or anywhere over a wheel control. */
  private onWheelEvent(unit: Unit, ev: WheelEvent, requireFocus: boolean): void {
    if (requireFocus && this.shadowRoot?.activeElement !== ev.currentTarget) return;
    if (!this.time) return;
    ev.preventDefault();
    const scale = ev.deltaMode === 1 ? 16 : ev.deltaMode === 2 ? 100 : 1;
    const raw = (Math.abs(ev.deltaY) >= Math.abs(ev.deltaX) ? ev.deltaY : ev.deltaX) * scale;
    const animate = !requireFocus;

    // A mouse notch is one step; trackpads send small deltas that add up.
    if (Math.abs(raw) >= 50) {
      this.wheelAcc = 0;
      this.step(unit, raw > 0 ? 1 : -1, MOVING_DELAY, animate);
      return;
    }
    this.wheelAcc += raw;
    while (Math.abs(this.wheelAcc) >= 30) {
      const dir: Step = this.wheelAcc > 0 ? 1 : -1;
      this.wheelAcc -= dir * 30;
      this.step(unit, dir, MOVING_DELAY, animate);
    }
  }

  // ---------- Scroll wheel ----------

  private onWheelPointerDown(unit: Unit, ev: PointerEvent): void {
    if (ev.button !== 0 || !this.time) return;
    const el = ev.currentTarget as HTMLElement;
    const item = el.querySelector('.wheel-item.current') as HTMLElement | null;
    const horizontal = el.classList.contains('horizontal');
    const size = (horizontal ? item?.offsetWidth : item?.offsetHeight) || 32;
    const pos = horizontal ? ev.clientX : ev.clientY;
    el.setPointerCapture(ev.pointerId);
    el.focus({ preventScroll: true });
    this.drag = { unit, pointerId: ev.pointerId, origin: pos, anchor: pos, size, horizontal, moved: false, target: ev.target };
  }

  private onWheelPointerMove(ev: PointerEvent): void {
    const d = this.drag;
    if (!d || ev.pointerId !== d.pointerId) return;
    const pos = d.horizontal ? ev.clientX : ev.clientY;
    if (!d.moved && Math.abs(pos - d.origin) < 5) return;
    d.moved = true;

    // Dragging up (or left) brings the next value into the middle.
    let delta = pos - d.anchor;
    while (delta <= -d.size / 2) {
      this.step(d.unit, 1, MOVING_DELAY);
      d.anchor -= d.size;
      delta += d.size;
    }
    while (delta >= d.size / 2) {
      this.step(d.unit, -1, MOVING_DELAY);
      d.anchor += d.size;
      delta -= d.size;
    }
    this._dragUnit = d.unit;
    this._dragOffset = delta;
  }

  private onWheelPointerUp(ev: PointerEvent): void {
    const d = this.drag;
    if (!d || ev.pointerId !== d.pointerId) return;
    this.drag = undefined;
    this._dragUnit = undefined;
    this._dragOffset = 0;

    if (!d.moved) {
      // A tap on a neighbor value steps to it.
      const item = (d.target as HTMLElement | null)?.closest?.('.wheel-item') as HTMLElement | null;
      const steps = Number(item?.dataset.step ?? 0);
      if (steps) {
        const dir: Step = steps > 0 ? 1 : -1;
        for (let i = 0; i < Math.abs(steps); i++) this.step(d.unit, dir, 0, i === Math.abs(steps) - 1);
      }
      return;
    }
    // Send the final value now instead of waiting out the moving delay.
    if (this._pending) this.change(this._pending);
  }

  private onWheelKey(unit: Unit, ev: KeyboardEvent): void {
    const up = ev.key === 'ArrowUp' || ev.key === 'ArrowRight';
    const down = ev.key === 'ArrowDown' || ev.key === 'ArrowLeft';
    if (!up && !down) return;
    ev.preventDefault();
    this.step(unit, up ? 1 : -1, MOVING_DELAY, true);
  }

  private async animateWheel(unit: Unit, dir: Step): Promise<void> {
    await this.updateComplete;
    const track = this.renderRoot.querySelector(`.unit-${unit} .wheel-track`) as HTMLElement | null;
    const item = track?.querySelector('.wheel-item.current') as HTMLElement | null;
    if (!track || !item || typeof track.animate !== 'function') return;
    const horizontal = this._config!.controls.direction === 'horizontal';
    const size = horizontal ? item.offsetWidth : item.offsetHeight;
    const axis = horizontal ? 'X' : 'Y';
    track.getAnimations().forEach((a) => a.cancel());
    track.animate(
      [{ transform: `translate${axis}(${-size + dir * size}px)` }, { transform: `translate${axis}(${-size}px)` }],
      { duration: 180, easing: 'cubic-bezier(0.2, 0.8, 0.3, 1)' },
    );
  }

  // ---------- Rendering ----------

  render(): TemplateResult | typeof nothing {
    const c = this._config;
    if (!c || !this.hass) return nothing;

    const entity = this.entity;
    if (!entity) return this.renderWarning(`Entity not found: ${c.entity}`);
    const domain = entity.entity_id.split('.')[0];
    if (domain !== 'input_datetime' && domain !== 'time') {
      return this.renderWarning('Use an input_datetime or time entity');
    }
    if (domain === 'input_datetime' && entity.attributes.has_time === false) {
      return this.renderWarning(`${entity.entity_id} has no time. Set has_time: true on the helper.`);
    }

    const t = this.time;
    const disabled = !t;
    const header = this.renderHeader(entity);
    const pos = header ? c.header.position : 'none';
    const headerStyle = header ? c.header.style : 'plain';

    return html`
      <ha-card class=${classMap({ embedded: c.layout.embedded })}>
        <div
          class=${classMap({
            card: true,
            [`pos-${pos}`]: true,
            [`hs-${headerStyle}`]: true,
            compact: c.layout.compact,
            embedded: c.layout.embedded,
            unavailable: disabled,
          })}
        >
          ${pos === 'top' || pos === 'start' ? header : nothing}
          <div class="picker">${this.renderFields(t)}</div>
          ${pos === 'bottom' || pos === 'end' ? header : nothing}
        </div>
      </ha-card>
    `;
  }

  private renderWarning(message: string): TemplateResult {
    return html`<ha-card><div class="warning">${message}</div></ha-card>`;
  }

  private renderHeader(entity: HassEntity): TemplateResult | null {
    const c = this._config!;
    const h = c.header;
    if (h.position === 'hidden') return null;
    const name = h.show_name ? this.computeName(entity) : '';
    const showIcon = h.icon !== 'hidden';
    if (!name && !showIcon) return null;

    const iconName = c.icon ?? (entity.attributes.icon as string | undefined) ?? 'mdi:clock-outline';
    const interactive = this.hasHeaderAction;

    return html`<div
      class="header style-${h.style} align-${h.align} icon-${h.icon}"
      role=${interactive ? 'button' : nothing}
      tabindex=${interactive ? 0 : nothing}
      @click=${interactive ? this.onHeaderClick : nothing}
      @pointerdown=${interactive ? this.onHeaderPointerDown : nothing}
      @pointerup=${interactive ? this.onHeaderPointerUp : nothing}
      @pointercancel=${interactive ? this.onHeaderPointerUp : nothing}
      @pointerleave=${interactive ? this.onHeaderPointerUp : nothing}
      @keydown=${interactive ? this.onHeaderKey : nothing}
    >
      ${showIcon ? html`<ha-icon class="header-icon" .icon=${iconName}></ha-icon>` : nothing}
      ${name ? html`<span class="name">${name}</span>` : nothing}
    </div>`;
  }

  private renderFields(time: HMS | null): TemplateResult {
    const c = this._config!;
    const disabled = !time;
    const t = time ?? { h: 0, m: 0, s: 0 };
    const arrangement = c.layout.arrangement;
    const units = UNITS.filter((u) => u !== 'second' || c.showSeconds);
    const parts: TemplateResult[] = [];

    units.forEach((unit, i) => {
      if (i > 0 && arrangement === 'row' && c.layout.separator) parts.push(this.renderSeparator());
      parts.push(this.renderUnit(unit, t, disabled));
    });
    if (c.hourMode === 12) parts.push(this.renderPeriod(t, disabled, units));

    return html`<div
      class="fields arr-${arrangement} align-${c.layout.align} labels-${c.labels.position}"
      style=${arrangement === 'grid' ? `--mtp-columns: ${c.layout.columns}` : nothing}
    >
      ${parts}
    </div>`;
  }

  private renderLabel(text: string): TemplateResult | typeof nothing {
    if (this._config!.labels.position === 'hidden') return nothing;
    // An empty label still takes space so fields stay aligned.
    return html`<span class="label">${text || '\u00a0'}</span>`;
  }

  private renderSeparator(): TemplateResult {
    return html`<div class="field separator" aria-hidden="true">
      ${this.renderLabel('')}
      <div class="control">${this._config!.layout.separator}</div>
    </div>`;
  }

  private renderUnit(unit: Unit, t: HMS, disabled: boolean): TemplateResult {
    const c = this._config!;
    const style = c.controls.style[unit];
    const vertical = c.controls.direction === 'vertical';
    return html`<div class="field unit unit-${unit} style-${style}">
      ${this.renderLabel(c.labels.text[unit])}
      <div class=${classMap({ control: true, vertical: vertical && style !== 'wheel' })}>
        ${style === 'wheel' ? this.renderWheel(unit, t, disabled) : this.renderStepper(unit, t, style, disabled)}
      </div>
    </div>`;
  }

  private show(t: HMS, unit: Unit, disabled: boolean): string {
    return disabled ? '--' : displayUnit(t, unit, this._config!.hourMode);
  }

  private renderValue(unit: Unit, t: HMS, disabled: boolean): TemplateResult {
    return html`<input
      class="value"
      type="text"
      inputmode="numeric"
      autocomplete="off"
      maxlength="2"
      aria-label=${UNIT_NAMES[unit]}
      .value=${live(this.show(t, unit, disabled))}
      ?disabled=${disabled}
      @focus=${(ev: FocusEvent) => (ev.target as HTMLInputElement).select()}
      @change=${(ev: Event) => this.onValueChange(unit, ev)}
      @keydown=${(ev: KeyboardEvent) => this.onValueKey(unit, ev)}
      @wheel=${(ev: WheelEvent) => this.onWheelEvent(unit, ev, true)}
    />`;
  }

  private renderStepper(unit: Unit, t: HMS, style: ControlStyle, disabled: boolean): TemplateResult {
    const value = this.renderValue(unit, t, disabled);
    if (style === 'input') return value;

    const vertical = this._config!.controls.direction === 'vertical';
    const arrows = style === 'arrows';
    const inc = this.renderStepButton(unit, 1, arrows ? (vertical ? ICONS.up : ICONS.right) : ICONS.plus, style, disabled);
    const dec = this.renderStepButton(unit, -1, arrows ? (vertical ? ICONS.down : ICONS.left) : ICONS.minus, style, disabled);
    return vertical ? html`${inc}${value}${dec}` : html`${dec}${value}${inc}`;
  }

  private renderStepButton(unit: Unit, dir: Step, path: string, style: ControlStyle, disabled: boolean): TemplateResult {
    return html`<button
      class="step ${style}"
      type="button"
      aria-label="${dir > 0 ? 'Increase' : 'Decrease'} ${UNIT_NAMES[unit]}"
      ?disabled=${disabled}
      @click=${() => this.onStepClick(unit, dir)}
      @pointerdown=${(ev: PointerEvent) => this.onStepPointerDown(ev, unit, dir)}
      @pointerup=${this.stopRepeat}
      @pointerleave=${this.stopRepeat}
      @pointercancel=${this.stopRepeat}
      @contextmenu=${(ev: Event) => ev.preventDefault()}
    >
      ${icon(path)}
    </button>`;
  }

  private renderWheel(unit: Unit, t: HMS, disabled: boolean): TemplateResult {
    const c = this._config!;
    const horizontal = c.controls.direction === 'horizontal';
    const size = c.steps[unit];
    const at = (offset: number): string => {
      let v = t;
      for (let i = 0; i < Math.abs(offset); i++) v = stepTime(v, unit, offset > 0 ? 1 : -1, size, false);
      return disabled ? '' : displayUnit(v, unit, c.hourMode);
    };
    const [min, max] = unitRange(unit, c.hourMode);
    const current = this.show(t, unit, disabled);
    const dragging = this._dragUnit === unit;

    return html`<div
      class=${classMap({ wheel: true, horizontal, dragging })}
      role="spinbutton"
      tabindex=${disabled ? -1 : 0}
      aria-label=${UNIT_NAMES[unit]}
      aria-valuemin=${min}
      aria-valuemax=${max}
      aria-valuenow=${disabled ? nothing : Number(current)}
      aria-valuetext=${current}
      aria-disabled=${disabled ? 'true' : 'false'}
      @wheel=${(ev: WheelEvent) => !disabled && this.onWheelEvent(unit, ev, false)}
      @pointerdown=${(ev: PointerEvent) => !disabled && this.onWheelPointerDown(unit, ev)}
      @pointermove=${this.onWheelPointerMove}
      @pointerup=${this.onWheelPointerUp}
      @pointercancel=${this.onWheelPointerUp}
      @keydown=${(ev: KeyboardEvent) => !disabled && this.onWheelKey(unit, ev)}
    >
      <div class="wheel-track" style="--mtp-wheel-offset: ${dragging ? this._dragOffset : 0}px">
        ${[-2, -1, 0, 1, 2].map(
          (offset) =>
            html`<span
              class=${classMap({ 'wheel-item': true, current: offset === 0 })}
              data-step=${offset}
              aria-hidden=${offset === 0 ? 'false' : 'true'}
              >${offset === 0 ? current : at(offset)}</span
            >`,
        )}
      </div>
    </div>`;
  }

  private renderPeriod(t: HMS, disabled: boolean, units: Unit[]): TemplateResult {
    const c = this._config!;
    let style = c.layout.period;
    if (style === 'auto') {
      const tall = units.some((u) => c.controls.style[u] === 'wheel' || (c.controls.style[u] !== 'input' && c.controls.direction === 'vertical'));
      style = c.layout.arrangement === 'row' && tall ? 'stacked' : 'inline';
    }
    const pm = isPM(t);
    const set = (value: boolean) => () => this.change(setPeriod(t, value));

    const content =
      style === 'toggle'
        ? html`<button
            class="period-btn toggle active"
            type="button"
            aria-label="${pm ? 'PM' : 'AM'}, switch to ${pm ? 'AM' : 'PM'}"
            ?disabled=${disabled}
            @click=${set(!pm)}
          >
            ${pm ? 'PM' : 'AM'}
          </button>`
        : html`<div class="period-group ${style}" role="group" aria-label="AM or PM">
            <button class=${classMap({ 'period-btn': true, active: !pm })} type="button" aria-pressed=${!pm} ?disabled=${disabled} @click=${set(false)}>
              AM
            </button>
            <button class=${classMap({ 'period-btn': true, active: pm })} type="button" aria-pressed=${pm} ?disabled=${disabled} @click=${set(true)}>
              PM
            </button>
          </div>`;

    return html`<div class="field period">
      ${this.renderLabel(c.labels.text.period)}
      <div class="control">${content}</div>
    </div>`;
  }
}

if (!customElements.get(CARD_TAG)) {
  customElements.define(CARD_TAG, MaiHaTimePicker);

  const w = window as unknown as { customCards?: unknown[] };
  w.customCards = w.customCards || [];
  w.customCards.push({
    type: CARD_TAG,
    name: 'mAI HA Time Picker',
    description: 'Time picker for input_datetime and time entities with flexible layouts and control styles.',
    preview: true,
  });

  console.info(`%c MAI-HA-TIME-PICKER %c v${VERSION} `, 'color:#fff;background:#03a9f4;font-weight:700', 'color:#03a9f4;background:#fff');
}
