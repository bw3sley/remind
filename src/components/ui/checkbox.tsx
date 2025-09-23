import { Pressable, View, Text } from "react-native";
import { Check } from "lucide-react-native";
export function Checkbox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked }}
      onPress={() => onChange(!checked)}
      className="min-h-12 flex-row items-center gap-3"
    >
      <View
        className={
          checked
            ? "size-6 rounded-md bg-accent items-center justify-center"
            : "size-6 rounded-md border border-line"
        }
      >
        {checked && <Check color="white" size={18} strokeWidth={1.5} />}
      </View>
      <Text className="font-regular text-base text-body">{label}</Text>
    </Pressable>
  );
}
