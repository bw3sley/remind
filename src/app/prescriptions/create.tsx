import { useState } from "react";
import {
  Modal,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
  KeyboardAvoidingView,
} from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { router } from "expo-router";
import { Plus } from "lucide-react-native";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Header } from "@/components/header";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { intervals } from "@/constants/data";
import { usePrescriptions } from "@/hooks/use-prescriptions";
const schema = z.object({
  name: z.string().trim().min(1, "Informe o remédio."),
  time: z.string().min(1, "Escolha o horário."),
  interval: z.string().min(1, "Escolha a recorrência."),
});
function format(date: Date) {
  return date.toTimeString().slice(0, 5);
}
export default function Create() {
  const { items, ready, save } = usePrescriptions();
  const { bottom } = useSafeAreaInsets();
  const [now, setNow] = useState(false);
  const [date, setDate] = useState(new Date());
  const [draftTime, setDraftTime] = useState(date);
  const [picker, setPicker] = useState<"time" | "interval">("interval");
  const [pickerVisible, setPickerVisible] = useState(false);
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { name: "", time: "", interval: "" },
  });
  function closePicker() {
    setPickerVisible(false);
  }
  function chooseTime(value: Date, useCurrentTime = false) {
    setNow(useCurrentTime);
    setDate(value);
    setValue("time", format(value), { shouldValidate: true });
    closePicker();
  }
  const submit = handleSubmit(async (data) => {
    if (
      await save([
        ...items,
        {
          ...data,
          id: String(Date.now()),
          time: now ? format(new Date()) : data.time,
        },
      ])
    )
      router.dismissTo("/prescriptions");
  });
  const android = Platform.OS === "android";
  const clock = (
    <DateTimePicker
      value={draftTime}
      mode="time"
      is24Hour
      display={android ? "default" : "spinner"}
      themeVariant="light"
      onChange={(event, value) => {
        if (event.type !== "set" || !value) closePicker();
        else if (android) chooseTime(value);
        else setDraftTime(value);
      }}
    />
  );
  return (
    <KeyboardAvoidingView
      className="flex-1 bg-surface"
      behavior={android ? undefined : "padding"}
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        keyboardShouldPersistTaps="handled"
      >
        <Header />
        <View
          className="flex-1 px-8 pt-2"
          style={{ paddingBottom: Math.max(bottom + 14, 48) }}
        >
          <Input.Root invalid={!!errors.name}>
            <Input.Label>Remédio</Input.Label>
            <Input.Control>
              <Controller
                control={control}
                name="name"
                render={({ field }) => (
                  <Input.Field
                    accessibilityLabel="Remédio"
                    placeholder="Nome do medicamento"
                    value={field.value}
                    onChangeText={field.onChange}
                    onBlur={field.onBlur}
                  />
                )}
              />
            </Input.Control>
            <Input.Error>{errors.name?.message}</Input.Error>
          </Input.Root>
          {(["time", "interval"] as const).map((key) => (
            <Input.Root key={key} className="mt-5" invalid={!!errors[key]}>
              <Input.Label>
                {key === "time" ? "Horário" : "Recorrência"}
              </Input.Label>
              <Input.Control>
                <Pressable
                  accessibilityRole="button"
                  className="flex-1 px-4 min-h-14 justify-center active:opacity-70"
                  onPress={() => {
                    if (key === "time") setDraftTime(date);
                    setPicker(key);
                    setPickerVisible(true);
                  }}
                >
                  <Text className="font-regular text-base text-body">
                    {watch(key) || (key === "time" ? "00:00" : "Selecione")}
                  </Text>
                </Pressable>
              </Input.Control>
              <Input.Error>{errors[key]?.message}</Input.Error>
            </Input.Root>
          ))}
          <View className="mt-2">
            <Checkbox
              label="Tomar agora"
              checked={now}
              onChange={(value) => {
                if (value) chooseTime(new Date(), true);
                else setNow(false);
              }}
            />
          </View>
          <View className="flex-1 min-h-10" />
          <Button.Root disabled={!ready || isSubmitting} onPress={submit}>
            <Button.Icon icon={Plus} />
            <Button.Text>Adicionar</Button.Text>
          </Button.Root>
        </View>
      </ScrollView>
      {pickerVisible && picker === "time" && android && clock}
      <Modal
        visible={pickerVisible && (picker === "interval" || !android)}
        transparent
        animationType="fade"
        onRequestClose={closePicker}
      >
        <View className="flex-1 justify-end bg-black/30">
          <Pressable
            accessibilityLabel="Fechar"
            className="flex-1"
            onPress={closePicker}
          />
          <View
            className="bg-surface rounded-t-3xl p-8"
            style={{ paddingBottom: bottom + 24 }}
          >
            {picker === "interval"
              ? intervals.map((option) => (
                  <Pressable
                    accessibilityRole="button"
                    key={option}
                    className="py-4 active:opacity-70"
                    onPress={() => {
                      setValue("interval", option, { shouldValidate: true });
                      closePicker();
                    }}
                  >
                    <Text className="font-label text-body text-base">
                      {option}
                    </Text>
                  </Pressable>
                ))
              : !android && (
                  <>
                    {clock}
                    <Button.Root onPress={() => chooseTime(draftTime)}>
                      <Button.Text>Confirmar horário</Button.Text>
                    </Button.Root>
                  </>
                )}
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}
