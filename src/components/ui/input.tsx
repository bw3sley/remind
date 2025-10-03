import {
  createContext,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  type TextInputProps,
} from "react-native";
import { Eye, EyeOff, CircleAlert } from "lucide-react-native";
import { tv } from "tailwind-variants";
import { twMerge } from "tailwind-merge";
const styles = tv({
  slots: {
    label: "font-label text-sm text-ink",
    control: "flex-row items-center rounded-lg border border-line min-h-14",
  },
  variants: {
    state: {
      idle: {},
      focused: { label: "text-accent", control: "border-accent" },
      invalid: { label: "text-brand", control: "border-brand" },
    },
  },
});
const Context = createContext({
  hidden: false,
  toggle: () => {},
  focus: (_value: boolean) => {},
  parts: styles(),
});
function Root({
  children,
  variant = "default",
  invalid,
  className,
}: PropsWithChildren<{
  variant?: "default" | "password";
  invalid?: boolean;
  className?: string;
}>) {
  const [hidden, setHidden] = useState(variant === "password");
  const [focused, focus] = useState(false);
  const parts = styles({
    state: invalid ? "invalid" : focused ? "focused" : "idle",
  });
  return (
    <Context.Provider
      value={{ hidden, toggle: () => setHidden(!hidden), focus, parts }}
    >
      <View className={twMerge("gap-2", className)}>{children}</View>
    </Context.Provider>
  );
}
function Label({ children }: PropsWithChildren) {
  return <Text className={useContext(Context).parts.label()}>{children}</Text>;
}
function Control({ children }: PropsWithChildren) {
  return (
    <View className={useContext(Context).parts.control()}>{children}</View>
  );
}
function Field({ className, onBlur, onFocus, ...props }: TextInputProps) {
  const { hidden, focus } = useContext(Context);
  return (
    <TextInput
      secureTextEntry={hidden}
      placeholderTextColor="#4D708F"
      onFocus={(e) => {
        focus(true);
        onFocus?.(e);
      }}
      onBlur={(e) => {
        focus(false);
        onBlur?.(e);
      }}
      className={twMerge(
        "flex-1 px-4 py-3 font-regular text-base text-body",
        className,
      )}
      {...props}
    />
  );
}
function ToggleVisibility() {
  const { hidden, toggle } = useContext(Context);
  const Glyph = hidden ? Eye : EyeOff;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={hidden ? "Mostrar senha" : "Ocultar senha"}
      onPress={toggle}
      className="size-12 items-center justify-center active:opacity-50"
    >
      <Glyph size={24} strokeWidth={1.5} color="#334FDC" />
    </Pressable>
  );
}
function ErrorMessage({ children }: PropsWithChildren) {
  return children ? (
    <View className="flex-row items-center gap-2">
      <CircleAlert color="#C02636" size={16} />
      <Text
        accessibilityRole="alert"
        className="font-regular text-xs text-brand"
      >
        {children}
      </Text>
    </View>
  ) : null;
}
export const Input = {
  Root,
  Label,
  Control,
  Field,
  ToggleVisibility,
  Error: ErrorMessage,
};
