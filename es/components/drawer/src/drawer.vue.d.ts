import { ClassValue } from "../../../utils/typescript.js";
import { DialogTransition } from "../../dialog/src/dialog.js";
import { DrawerProps } from "./drawer.js";
import * as _$vue from "vue";

//#region ../../packages/components/drawer/src/drawer.vue.d.ts
declare const __VLS_template: () => {
  __VLS_Slots: {
    header?: (props: {
      close: () => void;
      titleId: string;
      titleClass: string;
    }) => any;
  } & {
    title?: (props: {}) => any;
  } & {
    default?: (props: {}) => any;
  } & {
    footer?: (props: {}) => any;
  };
};
type __VLS_Slots = ReturnType<typeof __VLS_template>['__VLS_Slots'];
declare const __VLS_base: _$vue.DefineComponent<DrawerProps, {
  handleClose: () => void;
}, {}, {}, {}, _$vue.ComponentOptionsMixin, _$vue.ComponentOptionsMixin, {
  "update:modelValue": (value: boolean) => void;
  close: () => void;
  resize: (evt: MouseEvent, size: number) => void;
  open: () => void;
  closed: () => void;
  opened: () => void;
  openAutoFocus: () => void;
  closeAutoFocus: () => void;
  "resize-start": (evt: MouseEvent, size: number) => void;
  "resize-end": (evt: MouseEvent, size: number) => void;
}, string, _$vue.PublicProps, Readonly<DrawerProps> & Readonly<{
  "onUpdate:modelValue"?: ((value: boolean) => any) | undefined;
  onClose?: (() => any) | undefined;
  onResize?: ((evt: MouseEvent, size: number) => any) | undefined;
  onOpen?: (() => any) | undefined;
  onClosed?: (() => any) | undefined;
  onOpened?: (() => any) | undefined;
  onOpenAutoFocus?: (() => any) | undefined;
  onCloseAutoFocus?: (() => any) | undefined;
  "onResize-start"?: ((evt: MouseEvent, size: number) => any) | undefined;
  "onResize-end"?: ((evt: MouseEvent, size: number) => any) | undefined;
}>, {
  title: string;
  headerClass: string | false | Record<string, any> | ClassValue[] | null;
  bodyClass: string | false | Record<string, any> | ClassValue[] | null;
  footerClass: string | false | Record<string, any> | ClassValue[] | null;
  direction: "ltr" | "rtl" | "ttb" | "btt";
  size: string | number;
  overflow: boolean;
  appendTo: string | HTMLElement;
  transition: DialogTransition;
  draggable: boolean;
  closeOnClickModal: boolean;
  closeOnPressEscape: boolean;
  lockScroll: boolean;
  modal: boolean;
  openDelay: number;
  closeDelay: number;
  modalClass: string | false | Record<string, any> | ClassValue[] | null;
  headerAriaLevel: string;
  alignCenter: boolean;
  showClose: boolean;
  ariaLevel: string;
  withHeader: boolean;
  modalFade: boolean;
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