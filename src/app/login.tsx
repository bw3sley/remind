import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  View,
  Text,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Logo from "@/assets/images/logo.svg";
const schema = z.object({
  email: z.string().trim().email("Informe um e-mail válido."),
  password: z.string().min(6, "Use pelo menos 6 caracteres."),
});
export default function Login() {
  const { bottom, top } = useSafeAreaInsets();
  const { control, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });
  const submit = handleSubmit(() => router.replace("/home"));
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-brand"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar style="light" />
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View
          style={{ paddingTop: top }}
          className="min-h-40 flex-1 justify-center items-center"
        >
          <Logo width={204} height={48} accessibilityLabel="Remind" />
        </View>
        <View
          className="bg-surface rounded-t-3xl px-8 pt-12"
          style={{ paddingBottom: Math.max(bottom + 14, 48) }}
        >
          <Text className="font-heavy text-base text-ink mb-9">
            Entre para acessar suas receitas
          </Text>
          {(["email", "password"] as const).map((name) => {
            const password = name === "password",
              label = password ? "Senha" : "E-mail";
            return (
              <Controller
                key={name}
                name={name}
                control={control}
                render={({ field, fieldState: { error } }) => (
                  <Input.Root
                    className="mb-5"
                    variant={password ? "password" : "default"}
                    invalid={!!error}
                  >
                    <Input.Label>{label}</Input.Label>
                    <Input.Control>
                      <Input.Field
                        accessibilityLabel={label}
                        autoCapitalize="none"
                        autoCorrect={false}
                        keyboardType={password ? "default" : "email-address"}
                        placeholder={password ? "" : "email@exemplo.com"}
                        value={field.value}
                        onChangeText={field.onChange}
                        onBlur={field.onBlur}
                        onSubmitEditing={password ? submit : undefined}
                      />
                      {password && <Input.ToggleVisibility />}
                    </Input.Control>
                    <Input.Error>{error?.message}</Input.Error>
                  </Input.Root>
                )}
              />
            );
          })}
          <Button.Root className="mt-5" onPress={submit}>
            <Button.Text>Entrar</Button.Text>
          </Button.Root>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
