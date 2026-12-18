import { IconPropType } from "../../../utils/vue/icon.js";
import { ButtonProps } from "./button.js";
import * as _$vue from "vue";

//#region ../../packages/components/button/src/button.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    loading?: (props: {}) => any;
  } & {
    icon?: (props: {}) => any;
  } & {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<ButtonProps, {
  /** @description button html element */ref: _$vue.Ref<HTMLButtonElement | undefined, HTMLButtonElement | undefined>; /** @description button size */
  size: _$vue.ComputedRef<"" | "default" | "small" | "large">; /** @description button type */
  type: _$vue.ComputedRef<"" | "default" | "text" | "info" | "primary" | "success" | "warning" | "danger">; /** @description button disabled */
  disabled: _$vue.ComputedRef<boolean>; /** @description whether adding space */
  shouldAddSpace: _$vue.ComputedRef<boolean>;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  click: (evt: MouseEvent) => void;
}, string, _$vue.PublicProps, Readonly<ButtonProps> & Readonly<{
  onClick?: ((evt: MouseEvent) => any) | undefined;
}>, {
  disabled: boolean;
  type: "" | "default" | "text" | "info" | "primary" | "success" | "warning" | "danger";
  tag: string | _$vue.Component;
  text: boolean;
  round: boolean;
  dashed: boolean;
  plain: boolean;
  nativeType: "button" | "reset" | "submit";
  loadingIcon: IconPropType;
  autoInsertSpace: boolean;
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