import { useEffect } from "react";
import { router } from "expo-router";
import { LaunchScreen } from "@/components/launch-screen";

export default function Splash() {
  useEffect(() => {
    router.replace("/login");
  }, []);

  return <LaunchScreen />;
}
