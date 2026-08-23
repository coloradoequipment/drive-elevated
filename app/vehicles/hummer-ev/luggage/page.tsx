import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "GMC HUMMER EV Luggage & Cargo Guide | Drive Elevated",
  description:
    "Plan luggage for the Drive Elevated GMC HUMMER EV 3X using its eTrunk, removable Sky Panel storage, configurable rear cargo area, folded seats, cargo cover and roof crossbars.",
  alternates: {
    canonical: "https://www.driveelevated.com/vehicles/hummer-ev/luggage",
  },
};

const configurations = [
  {
    value: "11.3 cu. ft.",
    title: "Front eTrunk",
    text: "Approximate manufacturer capacity before accounting for the installed Sky Panel Storage Set.",
  },
  {
    value: "35.9 cu. ft.",
    title: "Behind Rear Seats",
    text: "Approximate maximum manufacturer cargo volume with five-passenger seating available.",
  },
  {
    value: "81.8 cu. ft.",
    title: "Rear Seats Folded",
    text: "Approximate maximum manufacturer cargo volume for larger items and fewer passengers.",
  },
];

export default function HummerLuggagePage() {
  return (
    <main className="min-h-screen bg-[#020407] text-white">
      <section className="mx-auto max-w-6xl px-6 py-12 md:px-10">
        <Link href="/vehicles/hummer-ev" className="mb-8 inline-block text-sm uppercase tracking-[0.2em] text-[#d6a85f]">
          ← Back to HUMMER EV
        </Link>

        <div className="rounded-[2rem] border border-[#d6a85f]/30 bg-[#11100c] p-6 md:p-10">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-[#d6a85f]">Luggage & Storage</p>
          <h1 className="mb-6 text-4xl font-bold md:text-6xl">HUMMER EV Cargo Guide</h1>
          <p className="max-w-3xl text-lg leading-8 text-white/75">
            Choose the right configuration before the trip. The HUMMER offers a front eTrunk, a wide five-passenger cargo area, foldable rear seats, and removable storage systems that trade organization for maximum open space.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10">
            <Image src="/images/hummer/hero.jpeg" alt="Moonshot Green Matte GMC HUMMER EV 3X" width={1600} height={900} className="aspect-video w-full object-cover" priority />
          </div>

          <section className="mt-10 grid gap-5 md:grid-cols-3">
            {configurations.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/10 bg-black/30 p-6">
                <p className="mb-3 text-3xl font-bold text-[#d6a85f]">{item.value}</p>
                <h2 className="mb-3 text-xl font-bold">{item.title}</h2>
                <p className="leading-7 text-white/70">{item.text}</p>
              </article>
            ))}
          </section>

          <StorageSection
            title="Front eTrunk & Sky Panel Storage"
            image="/images/hummer/luggage/sky-panel-storage.jpeg"
            imageAlt="GMC HUMMER EV eTrunk with Sky Panel Storage Set and removable roof panel stored in place"
          >
            <p>The front eTrunk is rated at approximately 11.3 cu. ft. This vehicle has the dedicated Sky Panel Storage Set installed, giving each removable roof panel an organized, protected place when the Infinity Roof is open.</p>
            <p>That organization consumes some usable luggage space. When maximum front storage is more important than carrying the panels, the storage set may be removed before the trip. Ask the owner to prepare the preferred configuration—do not force bags around the panels or place loose items against them.</p>
          </StorageSection>

          <StorageSection title="Rear Cargo Area" image="/images/hummer/luggage/rear-cargo.jpeg">
            <p>With all five seats available, GMC lists up to approximately 35.9 cu. ft. behind the rear seats. The retractable cargo cover can conceal smaller items, but bags must sit below it for the cover to close without pressure.</p>
            <p>The expandable/configurable cargo cubby can separate charging accessories, small bags, groceries, or outdoor gear. Reconfigure or collapse it when a larger uninterrupted floor is more useful, and keep loose items secured.</p>
          </StorageSection>

          <StorageSection title="Rear Seats Folded">
            <p>Folding the rear seats expands the manufacturer-listed maximum cargo volume to approximately 81.8 cu. ft. This is the best configuration for bulky items, but it reduces passenger seating and may require the front seats to be adjusted before the rear seatbacks fold cleanly.</p>
            <p>Protect finished surfaces, keep cargo below the window line when possible, and make sure nothing can slide forward under braking.</p>
          </StorageSection>

          <StorageSection title="Roof Crossbars">
            <p>Roof crossbars are installed, providing future flexibility for compatible equipment. Guest roof loads, attachment types and permitted weights are not assumed or pre-approved.</p>
            <p>Contact the owner before attaching anything to the crossbars. This also prevents conflicts with Infinity Roof panel removal and protects the roof finish.</p>
          </StorageSection>

          <section className="mt-8 rounded-2xl border border-[#d6a85f]/40 bg-[#d6a85f]/10 p-6 md:p-8">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a85f]">Before You Pack</p>
            <h2 className="mb-4 text-2xl font-bold">Choose Space or Sky Panel Storage</h2>
            <p className="max-w-4xl leading-8 text-white/80">Tell the owner whether the trip prioritizes open-air roof use, maximum eTrunk room, five-passenger seating, or maximum rear cargo volume. Preparing the vehicle in advance is easier and safer than changing large components after luggage is loaded.</p>
          </section>
        </div>
      </section>
    </main>
  );
}

function StorageSection({ title, image, imageAlt, children }: { title: string; image?: string; imageAlt?: string; children: React.ReactNode }) {
  return (
    <section className={`mt-8 rounded-2xl border border-white/10 bg-black/30 p-6 ${image ? "grid gap-6 md:grid-cols-2 md:items-center" : ""}`}>
      {image && <Image src={image} alt={imageAlt ?? title} width={1200} height={900} className="aspect-video w-full rounded-xl object-cover object-center" />}
      <div>
        <h2 className="mb-4 text-2xl font-bold">{title}</h2>
        <div className="space-y-4 leading-8 text-white/75">{children}</div>
      </div>
    </section>
  );
}
