import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Food from "@/components/sections/Food";
import People from "@/components/sections/People";
import Stay from "@/components/sections/Stay";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "Stay & Food — KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Stay · Food · People" title="हॉटेल नाही. घर." intro="पारंपरिक घर, चुलीवरचं जेवण आणि तुमचं स्वागत करणारी माणसं." image={IMG.veranda} />
      <Stay />
      <Food />
      <People />
    </>
  );
}
