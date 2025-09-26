import Animated, { FadeInDown } from "react-native-reanimated";
import { View, Text, Alert } from "react-native";
import { Clock, Repeat, Trash2, type LucideIcon } from "lucide-react-native";
import type { Prescription } from "@/hooks/use-prescriptions";
import { Button } from "./ui/button";
function Tag({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <View className="flex-row items-center gap-2 rounded-full bg-tag px-2 py-1.5">
      <Icon color="#4D708F" size={14} strokeWidth={1.5} />
      <Text className="font-regular text-xs text-ink">{text}</Text>
    </View>
  );
}
export function PrescriptionCard({
  item,
  onDelete,
}: {
  item: Prescription;
  onDelete: () => void;
}) {
  return (
    <Animated.View
      entering={FadeInDown.duration(220)}
      className="bg-panel rounded-xl border border-sky p-4 gap-2"
    >
      <View className="flex-row justify-between">
        <Text className="flex-1 font-heavy text-base text-body">
          {item.name}
        </Text>
        <Button.Root
          variant="ghost"
          className="-my-2 -mr-3"
          accessibilityLabel={"Excluir " + item.name}
          onPress={() =>
            Alert.alert("Excluir receita?", item.name, [
              { text: "Cancelar", style: "cancel" },
              { text: "Excluir", style: "destructive", onPress: onDelete },
            ])
          }
        >
          <Button.Icon icon={Trash2} size={16} color="#C02636" />
        </Button.Root>
      </View>
      <View className="flex-row flex-wrap gap-2">
        <Tag icon={Clock} text={item.time} />
        <Tag icon={Repeat} text={item.interval} />
      </View>
    </Animated.View>
  );
}
