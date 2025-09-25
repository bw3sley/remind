import {
  createContext,
  useContext,
  useState,


  type PropsWithChildren,
} from "react";


import { examples } from "@/constants/data";
export type Prescription = (typeof examples)[number];

const Context = createContext<{
  items: Prescription[];
  ready: boolean;
  save: (items: Prescription[]) => Promise<boolean>;
} | null>(null);
export function PrescriptionProvider({ children }: PropsWithChildren) {
  const [items,setItems]=useState(examples);
 const ready=true;
 async function save(next:Prescription[]){setItems(next);return true}
 return (<Context.Provider value={{ items, ready, save }}>
      {children}
    </Context.Provider>
  );
}
export function usePrescriptions() {
  const value = useContext(Context);
  if (!value) throw Error("Missing PrescriptionProvider");
  return value;
}
