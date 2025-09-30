import "@/global.css";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import { NunitoSans_400Regular } from "@expo-google-fonts/nunito-sans/400Regular";
import { NunitoSans_600SemiBold } from "@expo-google-fonts/nunito-sans/600SemiBold";
import { NunitoSans_800ExtraBold } from "@expo-google-fonts/nunito-sans/800ExtraBold";
import { StatusBar } from "expo-status-bar";
import { useReducedMotion } from "react-native-reanimated";
import { LaunchScreen } from "@/components/launch-screen";
import { PrescriptionProvider } from "@/hooks/use-prescriptions";
export default function Layout() {
  const reduced = useReducedMotion();
  const [loaded, error] = useFonts({
    NunitoSans_400Regular,
    NunitoSans_600SemiBold,
    NunitoSans_800ExtraBold,
  });
  if (error) throw error;
  if (!loaded) return <LaunchScreen />;
  return (
    <PrescriptionProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: reduced ? "fade" : "default",
        }}
      >
        <Stack.Screen name="login" options={{ animation: "fade" }} />
      </Stack>
    </PrescriptionProvider>
  );
}
