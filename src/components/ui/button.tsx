import { createContext, useContext } from "react";
import {
  Pressable,
  Text as Label,
  type PressableProps,
  type TextProps,
} from "react-native";
import type { LucideIcon } from "lucide-react-native";
import { tv } from "tailwind-variants";
import { twMerge } from "tailwind-merge";
const button = tv({
  base: "flex-row items-center justify-center gap-3 rounded-full",
  variants: {
    variant: {
      primary: "bg-brand active:bg-pressed min-h-14 px-5",
      secondary: "bg-ink active:bg-body min-h-14 px-5",
      icon: "bg-accent active:bg-highlight size-10",
      ghost: "size-10 active:opacity-50",
    },
  },
});
type Variant = "primary" | "secondary" | "icon" | "ghost";
const Style = createContext<Variant>("primary");
function Root({
  variant = "primary",
  className,
  ...props
}: PressableProps & { variant?: Variant }) {
  return (
    <Style.Provider value={variant}>
      <Pressable
        accessibilityRole="button"
        hitSlop={4}
        className={twMerge(button({ variant }), className)}
        {...props}
      />
    </Style.Provider>
  );
}
function Icon({
  icon: Glyph,
  color,
  size = 24,
}: {
  icon: LucideIcon;
  color?: string;
  size?: number;
}) {
  const variant = useContext(Style);
  return (
    <Glyph
      color={color ?? (variant === "ghost" ? "#17222B" : "white")}
      size={size}
      strokeWidth={1.5}
    />
  );
}
function Text({ className, ...props }: TextProps) {
  return (
    <Label
      className={twMerge("text-white font-heavy text-base", className)}
      {...props}
    />
  );
}
export const Button = { Root, Icon, Text };
