import { InputNumberProps } from "./input-number.js";
import * as _$vue from "vue";

//#region ../../packages/components/input-number/src/input-number.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    'decrease-icon'?: (props: {}) => any;
  } & {
    'increase-icon'?: (props: {}) => any;
  } & {
    prefix?: (props: {}) => any;
  } & {
    suffix?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<InputNumberProps, {
  /** @description get focus the input component */focus: () => void; /** @description remove focus the input component */
  blur: () => void;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:modelValue": (val: number | undefined) => void;
  change: (cur: number | undefined, prev: number | undefined) => void;
  input: (val: number | null | undefined) => void;
  blur: (e: FocusEvent) => void;
  focus: (e: FocusEvent) => void;
}, string, _$vue.PublicProps, Readonly<InputNumberProps> & Readonly<{
  "onUpdate:modelValue"?: ((val: number | undefined) => any) | undefined;
  onChange?: ((cur: number | undefined, prev: number | undefined) => any) | undefined;
  onInput?: ((val: number | null | undefined) => any) | undefined;
  onBlur?: ((e: FocusEvent) => any) | undefined;
  onFocus?: ((e: FocusEvent) => any) | undefined;
}>, {
  disabled: boolean;
  id: string;
  validateEvent: boolean;
  valueOnClear: number | "max" | "min" | null;
  step: number;
  stepStrictly: boolean;
  max: number;
  min: number;
  readonly: boolean;
  controls: boolean;
  controlsPosition: "" | "right";
  inputmode: "text" | "none" | "search" | "tel" | "url" | "email" | "numeric" | "decimal";
  align: "left" | "center" | "right";
  tabindex: string | number;
}, {}, {}, {}, string, _$vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
type __VLS_WithSlots<T, S> = T & {
  new (): {
    $slots: S;
  };
};
//#endregion
export { _default as default };