import { createContext, useContext } from "react";
import {
  Pressable,
  Text as Label,
  type PressableProps,
  type TextProps,
} from "react-native";
import type { LucideIcon } from "lucide-react-native";
import Animated, {
  cubicBezier,
  useReducedMotion,
} from "react-native-reanimated";
import { tv } from "tailwind-variants";
import { twMerge } from "tailwind-merge";
const pressCurve = cubicBezier(0.23, 1, 0.32, 1);
const button = tv({
  base: "flex-row items-center justify-center gap-3 rounded-full",
  variants: {
    variant: {
      primary: "bg-brand min-h-14 px-5",
      secondary: "bg-ink min-h-14 px-5",
      icon: "bg-accent size-10",
      ghost: "size-10",
    },
    pressed: { true: "" },
  },
  compoundVariants: [
    { variant: "primary", pressed: true, class: "bg-pressed" },
    { variant: "secondary", pressed: true, class: "bg-body" },
    { variant: "icon", pressed: true, class: "bg-highlight" },
  ],
});
type Variant = "primary" | "secondary" | "icon" | "ghost";
const Style = createContext<Variant>("primary");
function Root({
  variant = "primary",
  className,
  children,
  disabled,
  ...props
}: PressableProps & { variant?: Variant }) {
  const reduced = useReducedMotion();
  return (
    <Style.Provider value={variant}>
      <Pressable
        accessibilityRole="button"
        hitSlop={4}
        pressRetentionOffset={12}
        disabled={disabled}
        className={twMerge(disabled && "opacity-50", className)}
        {...props}
      >
        {(state) => {
          const pressed = state.pressed && !disabled;
          return (
            <Animated.View
              className={button({ variant, pressed })}
              style={{
                transitionProperty: reduced ? "opacity" : "transform",
                transitionDuration: pressed ? 120 : 100,
                transitionTimingFunction: pressCurve,
                opacity: pressed && (reduced || variant === "ghost") ? 0.5 : 1,
                transform: [{ scale: pressed && !reduced ? 0.97 : 1 }],
              }}
            >
              {typeof children === "function" ? children(state) : children}
            </Animated.View>
          );
        }}
      </Pressable>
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
