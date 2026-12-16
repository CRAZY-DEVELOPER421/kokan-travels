import type { Metadata } from "next";
import PageHeader from "@/components/layout/PageHeader";
import ContactDetails from "@/components/sections/ContactDetails";
import ContactForm from "@/components/sections/ContactForm";
import { IMG } from "@/data/data";

export const metadata: Metadata = { title: "Contact | KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Contact · संपर्क" title="आमच्याशी बोला" intro="Questions about dates, food or the trip? Send a message and we will get back to you." image={IMG.hero} />
      <section className="bg-cream py-16 md:py-24">
        <div className="mx-auto max-w-[1100px] px-6 lg:px-10 grid md:grid-cols-2 gap-10 lg:gap-16">
          <div><h2 className="font-mr text-2xl mb-5">संदेश पाठवा</h2><ContactForm /></div>
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
