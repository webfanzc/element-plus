import { IconPropType } from "../../../utils/vue/icon.js";
import { ClassValue } from "../../../utils/typescript.js";
import { MessageProps } from "./message.js";
import * as _$vue from "vue";

//#region ../../packages/components/message/src/message.vue.d.ts
declare function close(): void;
declare const __VLS_template: () => {
  __VLS_Slots: {
    default?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<MessageProps, {
  visible: _$vue.Ref<boolean, boolean>;
  bottom: _$vue.ComputedRef<number>;
  close: typeof close;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  destroy: () => void;
}, string, _$vue.PublicProps, Readonly<MessageProps> & Readonly<{
  onDestroy?: (() => any) | undefined;
}>, {
  id: string;
  type: "error" | "info" | "primary" | "success" | "warning";
  zIndex: number;
  offset: number;
  placement: "bottom" | "top" | "top-left" | "top-right" | "bottom-left" | "bottom-right";
  icon: IconPropType;
  onClose: () => void;
  plain: boolean;
  message: string | _$vue.VNode<_$vue.RendererNode, _$vue.RendererElement, {
    [key: string]: any;
  }> | (() => _$vue.VNode);
  showClose: boolean;
  duration: number;
  customClass: string | false | Record<string, any> | ClassValue[] | null;
  dangerouslyUseHTMLString: boolean;
  grouping: boolean;
  repeatNum: number;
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