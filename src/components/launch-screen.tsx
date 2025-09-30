import { View } from "react-native";
import { StatusBar } from "expo-status-bar";
import Logo from "@/assets/images/logo.svg";

export function LaunchScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-brand">
      <StatusBar style="light" />
      <Logo width={255} height={60} accessibilityLabel="Remind" />
    </View>
  );
}
