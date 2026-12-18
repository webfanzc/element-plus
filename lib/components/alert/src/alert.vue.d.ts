import { AlertProps } from "./alert.js";
import * as _$vue from "vue";

//#region ../../packages/components/alert/src/alert.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    icon?: (props: {}) => any;
  } & {
    title?: (props: {}) => any;
  } & {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<AlertProps, {}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  close: (evt: MouseEvent) => void;
}, string, _$vue.PublicProps, Readonly<AlertProps> & Readonly<{
  onClose?: ((evt: MouseEvent) => any) | undefined;
}>, {
  description: string;
  title: string;
  type: "error" | "primary" | "success" | "info" | "warning";
  effect: "light" | "dark";
  closable: boolean;
  closeText: string;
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