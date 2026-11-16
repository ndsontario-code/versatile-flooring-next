import type { Metadata } from "next";
import { UnderlayCatalog } from "@/components/UnderlayCatalog";

export const metadata: Metadata = {
  title: "Underlay | Flooring Accessories",
  description:
    "When it comes to choosing your new floor, it can be easy to overlook the underlay. With a range of underlays to choose from, Luxury Flooring has you covered. Available online now.",
};

export default function UnderlayPage() {
  return <UnderlayCatalog />;
}
