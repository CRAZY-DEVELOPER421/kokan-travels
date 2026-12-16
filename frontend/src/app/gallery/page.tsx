import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import Gallery from "@/components/sections/Gallery";
import Reels from "@/components/sections/Reels";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "Gallery | KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Gallery · आठवणी" title="कोकणाचे क्षण" intro="आमच्या घरातले, गावातले आणि पाहुण्यांचे खरे फोटो." image={IMG.night} />
      <Gallery />
      <Reels />
    </>
  );
}
