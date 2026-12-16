export interface LogresPinPadElement extends HTMLElement {
    length: number;
    scrambled: boolean;
    disabled: boolean;
    label: string;
    clear(): void;
}
/** Backwards-compatible alias for {@link LogresPinPadElement}. */
export type FcPinPadElement = LogresPinPadElement;
export interface PinEventDetail {
    pin: string;
}
/**
 * Registers `<logres-pin-pad>` (and the backwards-compatible `<fc-pin-pad>` alias) when called
 * without arguments, or registers a single custom element under `name`. Returns false when there is no DOM.
 */
export declare function definePinPad(name?: string): boolean;
//# sourceMappingURL=pin-pad.d.ts.map