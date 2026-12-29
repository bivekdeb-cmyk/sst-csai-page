import * as RadixSelect from "@radix-ui/react-select";
import { Glyph } from "./Glyph.jsx";

const SCROLL_BUTTON =
  "flex cursor-default items-center justify-center py-1 text-content-secondary [&_svg]:size-icon-sm";

export function SelectIcon({ children }) {
  return (
    <RadixSelect.Icon
      data-slot="select-icon"
      className="flex shrink-0 text-field-content in-disabled:text-content-disabled [&_svg:not([class*='size-'])]:size-icon-sm"
    >
      {children}
    </RadixSelect.Icon>
  );
}

export function SelectContent({ container, className = "min-w-(--radix-select-trigger-width)", children, ...props }) {
  return (
    <RadixSelect.Portal container={container}>
      <RadixSelect.Content
        position="popper"
        sideOffset={4}
        data-slot="select-content"
        className={`relative z-popover flex flex-col overflow-hidden rounded-xl border border-border-raised bg-surface-raised text-content shadow-raised font-sans max-h-[min(var(--size-listbox-max),var(--radix-select-content-available-height))] max-w-[min(var(--size-panel-md),var(--radix-select-content-available-width))] transition-[opacity,translate] duration-[var(--motion-duration-normal)] ease-productive-entrance starting:-translate-y-1 starting:opacity-0 motion-reduce:transition-none ${className}`}
        {...props}
      >
        <RadixSelect.ScrollUpButton data-slot="select-scroll-up-button" className={SCROLL_BUTTON}>
          <Glyph name="caret-up" />
        </RadixSelect.ScrollUpButton>
        <RadixSelect.Viewport data-slot="select-viewport" className="p-1">
          {children}
        </RadixSelect.Viewport>
        <RadixSelect.ScrollDownButton data-slot="select-scroll-down-button" className={SCROLL_BUTTON}>
          <Glyph name="caret-down" />
        </RadixSelect.ScrollDownButton>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
}

export function SelectItem({ value, textValue, children }) {
  return (
    <RadixSelect.Item
      value={value}
      textValue={textValue}
      data-slot="select-item"
      className="group/select-item relative flex w-full cursor-pointer select-none items-center gap-2 rounded-md px-3 py-2 text-left text-base text-content outline-none pointer-coarse:min-h-touch-min transition-colors duration-[var(--motion-duration-instant)] ease-productive-in-out motion-reduce:transition-none data-[highlighted]:bg-surface-brand-subtle data-[state=checked]:font-semibold data-[state=checked]:text-content-brand data-[disabled]:cursor-not-allowed data-[disabled]:bg-transparent data-[disabled]:font-regular data-[disabled]:text-content-disabled data-[two-line]:items-start [&_svg:not([class*='size-'])]:size-icon-md [&_[data-slot=select-item-text]_svg]:shrink-0 [&_[data-slot=select-item-text]_svg]:text-content-secondary data-[state=checked]:[&_[data-slot=select-item-text]_svg]:text-content-brand data-[disabled]:[&_[data-slot=select-item-text]_svg]:text-content-disabled"
    >
      <span
        data-slot="select-item-indicator"
        className="flex size-icon-sm shrink-0 items-center justify-center text-content-brand group-data-[two-line]/select-item:mt-1"
      >
        <RadixSelect.ItemIndicator>
          <Glyph name="check-bold" className="size-icon-sm" />
        </RadixSelect.ItemIndicator>
      </span>
      <span data-slot="select-item-text" className="[&>span]:contents flex min-w-0 flex-1 items-center gap-2">
        <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      </span>
    </RadixSelect.Item>
  );
}
