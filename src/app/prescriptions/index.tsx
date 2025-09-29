import { FlatList, View, Text } from "react-native";
import { Header } from "@/components/header";
import { PrescriptionCard } from "@/components/prescription-card";
import { usePrescriptions, type Prescription } from "@/hooks/use-prescriptions";

export default function Prescriptions() {
  const { items, ready, save } = usePrescriptions();
  const list = (
    <PrescriptionList
      items={items}
      ready={ready}
      onDelete={(id) => save(items.filter((row) => row.id !== id))}
    />
  );
  if (!__DEV__) return list;
  const { PrescriptionPreview } =
    // eslint-disable-next-line @typescript-eslint/no-require-imports -- keep fixtures out of release bundles
    require("@/components/prescription-preview") as typeof import("@/components/prescription-preview");
  return (
    <PrescriptionPreview>
      {(rows, remove) =>
        rows ? <PrescriptionList items={rows} ready onDelete={remove} /> : list
      }
    </PrescriptionPreview>
  );
}

function PrescriptionList({
  items,
  ready,
  onDelete,
}: {
  items: Prescription[];
  ready: boolean;
  onDelete: (id: string) => void;
}) {
  return (
    <View className="bg-sky flex-1">
      <Header list />
      <FlatList
        className="bg-white rounded-t-3xl"
        contentContainerStyle={{
          paddingHorizontal: 32,
          paddingVertical: 40,
          gap: 12,
        }}
        data={items}
        ListEmptyComponent={
          <Text className="text-body font-regular">
            {ready ? "Nenhuma receita cadastrada." : "Carregando…"}
          </Text>
        }
        renderItem={({ item }) => (
          <PrescriptionCard item={item} onDelete={() => onDelete(item.id)} />
        )}
      />
    </View>
  );
}
