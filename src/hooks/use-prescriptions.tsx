import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  type PropsWithChildren,
} from "react";
import { Alert } from "react-native";
import Storage from "@react-native-async-storage/async-storage";
import { examples } from "@/constants/data";
export type Prescription = (typeof examples)[number];
const key = "remind:prescriptions";
const Context = createContext<{
  items: Prescription[];
  ready: boolean;
  save: (items: Prescription[]) => Promise<boolean>;
} | null>(null);
export function PrescriptionProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<Prescription[]>([]);
  const [ready, setReady] = useState(false);
  const busy = useRef(false);
  useEffect(() => {
    async function load() {
      const raw = await Storage.getItem(key);
      if (raw === null) await Storage.setItem(key, JSON.stringify(examples));
      setItems(raw === null ? examples : JSON.parse(raw));
      setReady(true);
    }
    load().catch(() =>
      Alert.alert("Erro ao carregar receitas", "Reabra o aplicativo."),
    );
  }, []);
  async function save(next: Prescription[]) {
    if (!ready || busy.current) return false;
    busy.current = true;
    try {
      await Storage.setItem(key, JSON.stringify(next));
      setItems(next);
      return true;
    } catch {
      Alert.alert("Erro ao salvar", "Tente novamente.");
      return false;
    } finally {
      busy.current = false;
    }
  }
  return (
    <Context.Provider value={{ items, ready, save }}>
      {children}
    </Context.Provider>
  );
}
export function usePrescriptions() {
  const value = useContext(Context);
  if (!value) throw Error("Missing PrescriptionProvider");
  return value;
}
