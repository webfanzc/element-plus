import { IconPropType } from "../../../utils/vue/icon.js";
import { PopperEffect } from "../../popper/src/popper.js";
import { InputTagProps } from "./input-tag.js";
import * as _$vue from "vue";

//#region ../../packages/components/input-tag/src/input-tag.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    prefix?: (props: {}) => any;
  } & {
    tag?: (props: {
      value: string;
      index: number;
    }) => any;
  } & {
    tag?: (props: {
      value: string;
      index: number;
    }) => any;
  } & {
    suffix?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<InputTagProps, {
  focus: () => void;
  blur: () => void;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:modelValue": (value?: string[] | undefined) => void;
  change: (value?: string[] | undefined) => void;
  input: (value: string) => void;
  clear: () => void;
  blur: (evt: FocusEvent) => void;
  focus: (evt: FocusEvent) => void;
  "add-tag": (value: string | string[]) => void;
  "remove-tag": (value: string, index: number) => void;
  "drag-tag": (oldIndex: number, newIndex: number, value: string) => void;
}, string, _$vue.PublicProps, Readonly<InputTagProps> & Readonly<{
  "onUpdate:modelValue"?: ((value?: string[] | undefined) => any) | undefined;
  onChange?: ((value?: string[] | undefined) => any) | undefined;
  onInput?: ((value: string) => any) | undefined;
  onClear?: (() => any) | undefined;
  onBlur?: ((evt: FocusEvent) => any) | undefined;
  onFocus?: ((evt: FocusEvent) => any) | undefined;
  "onAdd-tag"?: ((value: string | string[]) => any) | undefined;
  "onRemove-tag"?: ((value: string, index: number) => any) | undefined;
  "onDrag-tag"?: ((oldIndex: number, newIndex: number, value: string) => any) | undefined;
}>, {
  trigger: "Enter" | "Space";
  disabled: boolean;
  clearIcon: IconPropType;
  maxCollapseTags: number;
  effect: PopperEffect;
  id: string;
  tagType: "primary" | "success" | "info" | "warning" | "danger";
  tagEffect: "light" | "dark" | "plain";
  validateEvent: boolean;
  tabindex: string | number;
  delimiter: string | RegExp;
  autocomplete: string;
  saveOnBlur: boolean;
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