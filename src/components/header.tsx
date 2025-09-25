import { Text, View } from "react-native";
import { ArrowLeft, Plus } from "lucide-react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "./ui/button";
export function Header({ list = false }: { list?: boolean }) {
  const { top } = useSafeAreaInsets();
  return (
    <View className="px-8 pb-7" style={{ paddingTop: top + 32 }}>
      <View className="flex-row justify-between h-10">
        <Button.Root
          variant="ghost"
          accessibilityLabel="Voltar"
          className="-ml-2 -mt-2"
          onPress={() => router.back()}
        >
          <Button.Icon icon={ArrowLeft} />
        </Button.Root>
        {list && (
          <Button.Root
            variant="icon"
            accessibilityLabel="Nova receita"
            onPress={() => router.push("/prescriptions/create")}
          >
            <Button.Icon icon={Plus} />
          </Button.Root>
        )}
      </View>
      <Text
        className={
          list
            ? "font-heavy text-xl text-accent mt-2"
            : "font-heavy text-xl text-brand mt-2"
        }
      >
        {list ? "Minhas receitas" : "Nova receita"}
      </Text>
      <Text className="font-regular text-sm text-body mt-2">
        {list
          ? "Acompanhe seus medicamentos cadastrados e gerencie lembretes"
          : "Adicione a sua prescrição médica para receber lembretes de quando tomar seu medicamento"}
      </Text>
    </View>
  );
}
