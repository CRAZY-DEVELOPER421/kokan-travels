import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import DayVideo from "@/components/sections/DayVideo";
import Days from "@/components/sections/Days";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "3-Day Itinerary — KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Your 3 days in Konkan" title="तुमचे कोकणातले तीन दिवस" intro="घड्याळ नाही, यादी नाही. फक्त तीन दिवस — घरात, गावात आणि समुद्रात." image={IMG.village} />
      <Days />
      <DayVideo />
    </>
  );
}
