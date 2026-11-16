import type { Metadata } from "next";
import { FittingEquipmentCatalog } from "@/components/FittingEquipmentCatalog";

export const metadata: Metadata = {
  title: "Fitting Equipment",
  description:
    "Shop our range of flooring fitting equipment, including feature strips and rubber mallets, for a professional finish.",
};

export default function FittingEquipmentPage() {
  return <FittingEquipmentCatalog />;
}
