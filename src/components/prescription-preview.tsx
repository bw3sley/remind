import { useEffect, useState, type ReactNode } from "react";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Storage from "@react-native-async-storage/async-storage";
import { fixture, modes, type Mode } from "@/constants/prescription-fixtures";
import type { Prescription } from "@/hooks/use-prescriptions";

const key = "remind:dev:prescription-mode";
const options = Object.keys(modes) as Mode[];

export function PrescriptionPreview({
  children,
}: {
  children: (
    rows: Prescription[] | null,
    remove: (id: string) => void,
  ) => ReactNode;
}) {
  const { bottom } = useSafeAreaInsets();
  const [mode, setMode] = useState<Mode | null>(null);
  const [rows, setRows] = useState<Prescription[] | null>(null);
  useEffect(() => {
    let active = true;
    Storage.getItem(key)
      .catch(() => null)
      .then((value) => {
        if (!active) return;
        const restored = options.find((option) => option === value) ?? "normal";
        setRows(fixture(restored));
        setMode(restored);
      });
    return () => {
      active = false;
    };
  }, []);

  function select(option: Mode) {
    setMode(option);
    setRows(fixture(option));
    Storage.setItem(key, option).catch(console.warn);
  }
  if (!mode) return null;
  return (
    <View className="flex-1 bg-white" style={{ paddingBottom: bottom }}>
      {children(rows, (id) =>
        setRows((current) => current?.filter((row) => row.id !== id) ?? null),
      )}
      <View className="flex-row flex-wrap self-center justify-center rounded-xl bg-panel p-1">
        {options.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: option === mode }}
            onPress={() => select(option)}
            className={
              option === mode
                ? "min-h-12 min-w-12 justify-center items-center px-2 rounded-lg bg-white"
                : "min-h-12 min-w-12 justify-center items-center px-2"
            }
          >
            <Text className="text-xs text-ink">{modes[option]}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
