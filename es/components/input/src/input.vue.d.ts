import { IconPropType } from "../../../utils/vue/icon.js";
import { InputAutoSize, InputModelModifiers, InputProps, InputType } from "./input.js";
import * as _$vue from "vue";
import { StyleValue } from "vue";

//#region ../../packages/components/input/src/input.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    prepend?: (props: {}) => any;
  } & {
    prefix?: (props: {}) => any;
  } & {
    suffix?: (props: {}) => any;
  } & {
    'password-icon'?: (props: {
      visible: boolean;
    }) => any;
  } & {
    append?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<InputProps, {
  /** @description HTML input element */input: _$vue.ShallowRef<HTMLInputElement | undefined, HTMLInputElement | undefined>; /** @description HTML textarea element */
  textarea: _$vue.ShallowRef<HTMLTextAreaElement | undefined, HTMLTextAreaElement | undefined>; /** @description HTML element, input or textarea */
  ref: _$vue.ComputedRef<HTMLInputElement | HTMLTextAreaElement | undefined>; /** @description style of textarea. */
  textareaStyle: _$vue.ComputedRef<StyleValue>; /** @description from props (used on unit test) */
  autosize: _$vue.Ref<InputAutoSize | undefined, InputAutoSize | undefined>; /** @description is input composing */
  isComposing: _$vue.Ref<boolean, boolean>; /** @description whether the password is visible */
  passwordVisible: _$vue.Ref<boolean, boolean>; /** @description HTML input element native method */
  focus: () => void | undefined; /** @description HTML input element native method */
  blur: () => void | undefined; /** @description HTML input element native method */
  select: () => void; /** @description clear input value */
  clear: (evt?: MouseEvent) => void; /** @description resize textarea. */
  resizeTextarea: () => void;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:modelValue": (value: string) => void;
  change: (value: string, evt?: Event | undefined) => void;
  clear: (evt: MouseEvent | undefined) => void;
  input: (value: string) => void;
  mouseenter: (evt: MouseEvent) => void;
  mouseleave: (evt: MouseEvent) => void;
  focus: (evt: FocusEvent) => void;
  blur: (evt: FocusEvent) => void;
  keydown: (evt: Event | KeyboardEvent) => void;
  compositionstart: (evt: CompositionEvent) => void;
  compositionupdate: (evt: CompositionEvent) => void;
  compositionend: (evt: CompositionEvent) => void;
}, string, _$vue.PublicProps, Readonly<InputProps> & Readonly<{
  "onUpdate:modelValue"?: ((value: string) => any) | undefined;
  onChange?: ((value: string, evt?: Event | undefined) => any) | undefined;
  onClear?: ((evt: MouseEvent | undefined) => any) | undefined;
  onInput?: ((value: string) => any) | undefined;
  onMouseenter?: ((evt: MouseEvent) => any) | undefined;
  onMouseleave?: ((evt: MouseEvent) => any) | undefined;
  onFocus?: ((evt: FocusEvent) => any) | undefined;
  onBlur?: ((evt: FocusEvent) => any) | undefined;
  onKeydown?: ((evt: Event | KeyboardEvent) => any) | undefined;
  onCompositionstart?: ((evt: CompositionEvent) => any) | undefined;
  onCompositionupdate?: ((evt: CompositionEvent) => any) | undefined;
  onCompositionend?: ((evt: CompositionEvent) => any) | undefined;
}>, {
  modelValue: string | number | null;
  disabled: boolean;
  tabindex: string | number;
  validateEvent: boolean;
  type: InputType;
  clearIcon: IconPropType;
  modelModifiers: InputModelModifiers;
  autocomplete: string;
  wordLimitPosition: "inside" | "outside";
  inputStyle: string | false | _$vue.CSSProperties | StyleValue[] | null;
  rows: number;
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