import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Experiences from "@/components/sections/Experiences";
import Journey from "@/components/sections/Journey";
import Seasons from "@/components/sections/Seasons";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "Experiences — KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Experiences · अनुभव" title="चौदा गोष्टी, ज्या फोटोत मावत नाहीत." intro="शेती, मासेमारी, चुलीवरचं जेवण, मंदिरं आणि आजीच्या गोष्टी — कोकणातलं खरं जगणं." image={IMG.paddyFarmer} />
      <Experiences />
      <Journey />
      <Seasons />
    </>
  );
}
