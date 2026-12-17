import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/layout/PageHeader";
import ContactDetails from "@/components/sections/ContactDetails";
import ContactForm from "@/components/sections/ContactForm";
import { IMG, img } from "@/data/data";

export const metadata: Metadata = { title: "Contact | KokanGhar" };

export default function Page() {
  return (
    <>
      <PageHeader eyebrow="Contact · संपर्क" title="आमच्याशी बोला" intro="Questions about dates, food or the stay? Write to us and a real person will reply." image={IMG.hero} />

      <section className="bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5 lg:order-1 order-2"><ContactDetails /></div>
          <div className="lg:col-span-7 lg:order-2 order-1 rounded-lg bg-white border border-soil/12 shadow-[0_20px_50px_-30px_rgba(58,34,22,.35)] p-6 sm:p-9">
            <p className="text-[0.78rem] uppercase tracking-[0.2em] font-semibold text-laterite">Send a message</p>
            <h2 className="font-mr mt-3 mb-7 text-[clamp(1.6rem,3vw,2.2rem)] leading-[1.35]">संदेश पाठवा</h2>
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden bg-soil-deep text-cream">
        <img src={img(IMG.village)} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-soil-deep/80" />
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10 py-14 md:py-16 flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-mr text-[clamp(1.5rem,3vw,2.1rem)] leading-[1.35]">Not sure which trip suits you?</h2>
            <p className="mt-2 text-cream/80">Answer a few questions and the planner will suggest a package, a budget and a day-by-day plan.</p>
          </div>
          <Link href="/plan" className="inline-flex items-center rounded-md bg-laterite px-7 py-3.5 font-semibold hover:bg-laterite-dark transition-colors">Plan my Konkan</Link>
        </div>
      </section>
    </>
  );
}
