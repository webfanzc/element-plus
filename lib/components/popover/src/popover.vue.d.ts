import { Arrayable, ClassValue } from "../../../utils/typescript.js";
import { PopperEffect, PopperInstance } from "../../popper/src/popper.js";
import { Options, Placement } from "../../popper/index.js";
import { TooltipTriggerType } from "../../tooltip/src/trigger.js";
import { PopoverProps } from "./popover.js";
import * as _$vue from "vue";

//#region ../../packages/components/popover/src/popover.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    reference?: (props: {}) => any;
  } & {
    default?: (props: {
      hide: () => void;
    }) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<PopoverProps, {
  /** @description popper ref */popperRef: _$vue.ComputedRef<PopperInstance | undefined>; /** @description hide popover */
  hide: () => void;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:visible": (value: boolean) => void;
  "before-enter": () => void;
  "before-leave": () => void;
  "after-enter": () => void;
  "after-leave": () => void;
}, string, _$vue.PublicProps, Readonly<PopoverProps> & Readonly<{
  "onUpdate:visible"?: ((value: boolean) => any) | undefined;
  "onBefore-enter"?: (() => any) | undefined;
  "onBefore-leave"?: (() => any) | undefined;
  "onAfter-enter"?: (() => any) | undefined;
  "onAfter-leave"?: (() => any) | undefined;
}>, {
  title: string;
  trigger: Arrayable<TooltipTriggerType>;
  loop: boolean;
  style: string | false | _$vue.CSSProperties | _$vue.StyleValue[] | null;
  placement: Placement;
  showAfter: number;
  hideAfter: number;
  autoClose: number;
  boundariesPadding: number;
  offset: number;
  popperOptions: Partial<Options>;
  strategy: "fixed" | "absolute";
  arrowOffset: number;
  effect: PopperEffect;
  enterable: boolean;
  popperClass: string | false | Record<string, any> | ClassValue[] | null;
  popperStyle: string | false | _$vue.CSSProperties | _$vue.StyleValue[] | null;
  stopPopperMouseEvent: boolean;
  visible: boolean | null;
  pure: boolean;
  focusOnShow: boolean;
  trapping: boolean;
  virtualTriggering: boolean;
  content: string;
  teleported: boolean;
  persistent: boolean;
  width: string | number;
  showArrow: boolean;
  triggerKeys: string[];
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