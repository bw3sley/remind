import { useEffect } from "react";
import { View } from "react-native";
import { router } from "expo-router";
import { StatusBar } from "expo-status-bar";
import Animated, { FadeIn } from "react-native-reanimated";
import Logo from "@/assets/images/logo.svg";
export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace("/login"), 1400);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View className="flex-1 items-center justify-center bg-brand">
      <StatusBar style="light" />
      <Animated.View entering={FadeIn.duration(450)}>
        <Logo width={255} height={60} accessibilityLabel="Remind" />
      </Animated.View>
    </View>
  );
}
