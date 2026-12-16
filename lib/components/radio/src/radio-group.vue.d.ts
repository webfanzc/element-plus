import { RadioGroupProps, radioOptionProp } from "./radio-group.js";
import * as vue from "vue";

//#region ../../packages/components/radio/src/radio-group.vue.d.ts
declare var __VLS_1: {};
type __VLS_Slots = {} & {
  default?: (props: typeof __VLS_1) => any;
};
declare const __VLS_base: vue.DefineComponent<RadioGroupProps, {}, {}, {}, {}, vue.ComponentOptionsMixin, vue.ComponentOptionsMixin, {
  "update:modelValue": (val: string | number | boolean | undefined) => void;
  change: (val: string | number | boolean | undefined) => void;
}, string, vue.PublicProps, Readonly<RadioGroupProps> & Readonly<{
  "onUpdate:modelValue"?: ((val: string | number | boolean | undefined) => any) | undefined;
  onChange?: ((val: string | number | boolean | undefined) => any) | undefined;
}>, {
  id: string;
  disabled: boolean;
  modelValue: string | number | boolean;
  type: "radio" | "button";
  validateEvent: boolean;
  name: string;
  fill: string;
  props: radioOptionProp;
  textColor: string;
}, {}, {}, {}, string, vue.ComponentProvideOptions, false, {}, any>;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
declare const _default: typeof __VLS_export;
type __VLS_WithSlots<T, S> = T & {
  new (): {
    $slots: S;
  };
};
//#endregion
export { _default };