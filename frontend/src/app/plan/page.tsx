import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import KonkanMap from "@/components/sections/KonkanMap";
import Planner from "@/components/sections/Planner";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "Plan Your Trip — KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Trip Planner" title="तुमचा कोकण, तुमच्या पद्धतीने" intro="काही प्रश्नांची उत्तरं द्या — आम्ही तुमच्यासाठी योग्य पॅकेज आणि मार्ग सुचवू." image={IMG.sea} />
      <Planner />
      <KonkanMap />
    </>
  );
}
