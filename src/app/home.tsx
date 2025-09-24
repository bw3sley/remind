import { useState } from "react";
import { Alert, Image, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, LogOut, Star } from "lucide-react-native";
import Paper from "@/assets/images/paper.svg";
import Pills from "@/assets/images/pills.svg";
import { Button } from "@/components/ui/button";
import { user } from "@/constants/data";
const links = [
  {
    title: "Minhas receitas",
    description: "Acompanhe os medicamentos e gerencie lembretes",
    path: "/prescriptions",
    Icon: Paper,
  },
  {
    title: "Nova receita",
    description: "Cadastre novos lembretes de receitas",
    path: "/prescriptions/create",
    Icon: Pills,
  },
] as const;
export default function Home() {
  const [offline, setOffline] = useState(false);
  const { top, bottom } = useSafeAreaInsets();
  return (
    <ScrollView
      className="bg-sky"
      contentContainerStyle={{ flexGrow: 1, paddingTop: top + 32 }}
    >
      <View className="px-8 pb-7">
        <View className="flex-row justify-between">
          <Image
            source={
              offline
                ? require("@/assets/images/avatar.png")
                : { uri: "https://github.com/bw3sley.png" }
            }
            onError={() => setOffline(true)}
            className="size-16 rounded-full border-[1.5px] border-accent"
          />
          <Button.Root
            variant="ghost"
            className="-mr-2 -mt-2"
            accessibilityLabel="Sair"
            onPress={() => router.replace("/login")}
          >
            <Button.Icon icon={LogOut} color="#C02636" />
          </Button.Root>
        </View>
        <Text className="font-regular text-body text-base mt-4">
          Boas vindas
        </Text>
        <Text className="font-heavy text-xl text-ink">{user}</Text>
      </View>
      <View
        className="flex-1 rounded-t-3xl bg-surface pt-10 px-8 gap-4"
        style={{ paddingBottom: Math.max(bottom + 14, 48) }}
      >
        {links.map(({ title, description, path, Icon }) => (
          <Pressable
            accessibilityRole="button"
            key={title}
            onPress={() => router.push(path)}
            className="flex-row rounded-xl p-3 bg-panel border border-sky gap-4 active:opacity-70"
          >
            <View className="bg-sky w-20 min-h-[88px] rounded-lg items-center justify-center">
              <Icon />
            </View>
            <View className="flex-1 justify-center">
              <Text className="font-heavy text-base text-ink pr-4">
                {title}
              </Text>
              <Text className="font-regular text-sm text-body mt-2">
                {description}
              </Text>
            </View>
            <ChevronRight
              style={{ position: "absolute", right: 12, top: 14 }}
              color="#A2B9CD"
              strokeWidth={1.5}
              size={20}
            />
          </Pressable>
        ))}
        <View className="flex-1 min-h-6" />
        <Button.Root
          variant="secondary"
          onPress={() =>
            Alert.alert(
              "Avaliar",
              "A avaliação não está disponível nesta demonstração.",
            )
          }
        >
          <Button.Icon icon={Star} />
          <Button.Text>Avaliar</Button.Text>
        </Button.Root>
      </View>
    </ScrollView>
  );
}
