import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  BatteryCharging,
  Boxes,
  CarFront,
  Gauge,
  MoveDiagonal,
  PanelsTopLeft,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PageHero from "../../components/PageHero";
import GuideCard from "../../components/GuideCard";
import NumberedTipCard from "../../components/NumberedTipCard";

const canonical = "https://www.driveelevated.com/vehicles/hummer-ev";

export const metadata: Metadata = {
  title: "2024 GMC HUMMER EV 3X Rental Sacramento | Drive Elevated",
  description:
    "Experience a Moonshot Green Matte 2024 GMC HUMMER EV 3X with tri-motor performance, removable Infinity Roof Sky Panels, CrabWalk and premium Sacramento airport delivery from Drive Elevated.",
  alternates: { canonical },
  openGraph: {
    type: "website",
    url: canonical,
    title: "2024 GMC HUMMER EV 3X | Drive Elevated",
    description:
      "Electric supertruck performance, open-air Infinity Roof adventure, CrabWalk, and Sacramento airport delivery.",
    images: [{
      url: "/images/hummer/hero.jpeg",
      width: 1200,
      height: 630,
      alt: "Moonshot Green Matte 2024 GMC HUMMER EV 3X SUV",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "2024 GMC HUMMER EV 3X | Drive Elevated",
    description: "Meet the Moonshot Green Matte tri-motor HUMMER EV 3X in Sacramento.",
    images: ["/images/hummer/hero.jpeg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Car",
      "@id": `${canonical}#vehicle`,
      name: "2024 GMC HUMMER EV 3X SUV",
      url: canonical,
      description:
        "A Moonshot Green Matte 2024 GMC HUMMER EV 3X SUV offered through Drive Elevated with tri-motor Performance e4WD, Infinity Roof, CrabWalk and five-passenger seating.",
      image: ["https://www.driveelevated.com/images/hummer/hero.jpeg"],
      brand: { "@type": "Brand", name: "GMC" },
      manufacturer: { "@type": "Organization", name: "GMC" },
      model: "HUMMER EV",
      vehicleModelDate: "2024",
      vehicleConfiguration: "3X SUV, Tri-Motor Performance e4WD",
      bodyType: "Sport Utility Vehicle",
      color: "Moonshot Green Matte",
      fuelType: "Electric",
      driveWheelConfiguration: "https://schema.org/FourWheelDriveConfiguration",
      seatingCapacity: 5,
      vehicleSpecialUsage: "Commercial rental",
      provider: {
        "@type": "Organization",
        "@id": "https://www.driveelevated.com/#organization",
        name: "Drive Elevated",
      },
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.driveelevated.com" },
        { "@type": "ListItem", position: 2, name: "Vehicles", item: "https://www.driveelevated.com/#vehicles" },
        { "@type": "ListItem", position: 3, name: "GMC HUMMER EV 3X", item: canonical },
      ],
    },
  ],
};

const quickStart = [
  { icon: CarFront, title: "Start & Drive", href: "#start", text: "Key, brake, selector, one-pedal feel, and a calm first few minutes." },
  { icon: BatteryCharging, title: "Charging", href: "#charging", text: "Connector basics, trip planning, and DC fast charging up to 300 kW." },
  { icon: PanelsTopLeft, title: "Infinity Roof", href: "#roof", text: "Removable Sky Panels, careful handling, and their dedicated storage set." },
  { icon: MoveDiagonal, title: "CrabWalk", href: "#crabwalk", text: "What the diagonal low-speed maneuvering mode does and when to leave it off." },
  { icon: Gauge, title: "Ride & Performance", href: "#performance", text: "Four-wheel steering, air suspension, Extract Mode, and Watts to Freedom." },
  { icon: Boxes, title: "Storage", href: "/vehicles/hummer-ev/luggage", text: "eTrunk, rear cubby, cargo cover, folded-seat capacity, and roof crossbars." },
];

const tips = [
  { icon: CarFront, title: "It Is Very Large", text: "Use the cameras, take wide turns, and choose parking spaces with extra room." },
  { icon: BatteryCharging, title: "Plan Charging", text: "Check the route and charging stops before a longer drive; cold, speed and elevation affect range." },
  { icon: ShieldCheck, title: "Assist, Not Autonomy", text: "Super Cruise requires attention and only operates when its conditions are met." },
  { icon: Sparkles, title: "Special Modes Need Space", text: "CrabWalk, Extract Mode and Watts to Freedom are specialized features, not everyday driving modes." },
];

export default function HummerEvPage() {
  return (
    <main className="min-h-screen bg-[#020407] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <PageHero
        eyebrow="Drive Elevated · Moonshot Green Matte"
        title="Your GMC HUMMER EV 3X Experience"
        subtitle="Electric supertruck presence, open-air Infinity Roof adventure, and three-motor performance in a premium five-passenger SUV."
        image="/images/hummer/hero.jpeg"
      />

      <section className="px-6 pb-16 md:px-16">
        <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.35em] text-[#d6a85f]">Welcome</p>
          <h2 className="mb-5 text-3xl font-bold">A Different Kind of Premium EV</h2>
          <div className="max-w-4xl space-y-5 leading-8 text-white/75">
            <p>This 2024 HUMMER EV 3X combines an estimated 830 horsepower, Performance Torque Vectoring e4WD, four-wheel steering and Adaptive Air Ride Suspension with a quiet, spacious cabin.</p>
            <p>Its unusual features are part of the fun, but the best guest experience begins with the basics: settle in, learn the cameras and controls, plan charging, and use specialized modes only in a safe, appropriate setting.</p>
          </div>
        </div>
      </section>

      <section className="px-6 pb-16 md:px-16">
        <p className="mb-5 text-sm uppercase tracking-[0.45em] text-[#d6a85f]">Start Here</p>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {quickStart.map((item) => <GuideCard key={item.title} {...item} />)}
        </div>
      </section>

      <section className="px-6 pb-16 md:px-16">
        <div className="rounded-3xl border border-[#d6a85f]/30 bg-[#d6a85f]/10 p-8 md:p-10">
          <h2 className="mb-8 text-3xl font-bold">Four Things Every HUMMER EV Guest Should Know</h2>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {tips.map((item, index) => <NumberedTipCard key={item.title} number={`0${index + 1}`} {...item} />)}
          </div>
        </div>
      </section>

      <GuideSection id="start" title="Start, Select Drive, and Settle In">
        <p>With the key in the vehicle, press the brake and use the electronic selector to choose Drive or Reverse. Confirm the selection in the driver display before moving. Electric torque arrives immediately, so use a smooth accelerator input until the vehicle feels familiar.</p>
        <p>Before leaving, adjust the seat and mirrors, locate the camera view, and note the vehicle&apos;s width. The available four-wheel steering helps maneuverability, but it does not make the HUMMER small.</p>
      </GuideSection>

      <GuideSection id="charging" title="Electric Charging Basics">
        <p>Open the charge door, connect the station cable firmly, and confirm charging on the vehicle display or charger. The HUMMER EV supports DC fast charging capability up to 300 kW when vehicle and charger conditions allow.</p>
        <p>For road trips, use the navigation system to plan charging. Charging power varies with battery temperature, state of charge and the station; the fastest portion is generally before the battery becomes nearly full.</p>
      </GuideSection>

      <GuideSection id="roof" title="Infinity Roof & Sky Panel Storage" image="/images/hummer/gallery/07.jpeg">
        <p>The four removable Sky Panels create the HUMMER&apos;s signature open-air experience. Panels are large finished components: remove or reinstall them only when parked, follow the labeled order and latches, and use two people whenever a panel feels awkward.</p>
        <p>This vehicle&apos;s front eTrunk includes the Sky Panel Storage Set. It keeps removed panels organized and protected, but reduces available luggage room. The system may be removed before a trip when maximum front storage is preferred—coordinate that configuration with the owner rather than forcing luggage around stored panels.</p>
      </GuideSection>

      <GuideSection id="crabwalk" title="CrabWalk & Four-Wheel Steering" image="/images/hummer/gallery/09.jpeg">
        <p>CrabWalk is a low-speed four-wheel-steering mode that turns the rear wheels in the same direction as the fronts, allowing the vehicle to move diagonally for maneuvering off-road or in tight parking situations.</p>
        <p>Center the wheel, then hold the 4-Wheel Steer button at the 9 o&apos;clock side of the Driver Mode Control dial for about six seconds until the on-screen animation completes. An orange crab symbol confirms engagement. Press the button again to disengage. GMC specifies activation only at very low speed (up to 1.2 mph); it will disengage after sustained speeds above 25 mph.</p>
        <p className="text-[#d6a85f]">Use only with clear space and full awareness of the vehicle&apos;s corners. It is a maneuvering tool, not a stunt mode.</p>
      </GuideSection>

      <GuideSection id="performance" title="Ride Height, Watts to Freedom & Super Cruise" image="/images/hummer/gallery/08.jpeg">
        <p>Adaptive Air Ride Suspension may raise or lower the vehicle based on drive mode and conditions. Extract Mode provides additional height for specific low-speed obstacles; it is not intended for normal road travel.</p>
        <p>Watts to Freedom is the HUMMER&apos;s launch-control sequence. Its acceleration is extreme and requires the correct conditions, significant clear space and full driver control. Rental guests should not activate it unless the owner has expressly approved and explained its use.</p>
        <p>Super Cruise can provide hands-free driving on compatible roads when the system indicates it is available. Keep your eyes on the road, remain ready to take over immediately and follow every prompt; it is a driver-assistance feature, not autonomous driving.</p>
      </GuideSection>

      <GuideSection id="cargo" title="Flexible Cargo for Five" image="/images/hummer/luggage/rear-cargo.jpeg">
        <p>The front eTrunk provides approximately 11.3 cu. ft. before accounting for the Sky Panel Storage Set. The rear offers up to approximately 35.9 cu. ft. behind the seats and 81.8 cu. ft. with the rear seats folded.</p>
        <p>The retractable cargo cover helps conceal smaller items, while the expandable cubby system can separate gear. Roof crossbars are installed, but do not attach roof equipment or assume a permitted load without owner approval.</p>
        <Link href="/vehicles/hummer-ev/luggage" className="font-semibold text-[#d6a85f]">Open the HUMMER EV luggage guide →</Link>
      </GuideSection>

      <section className="px-6 pb-20 md:px-16">
        <div className="grid gap-5 md:grid-cols-3">
          <GuideCard icon={Boxes} title="Luggage Guide" text="Choose the right eTrunk and rear-cargo configuration before packing." href="/vehicles/hummer-ev/luggage" />
          <GuideCard icon={CarFront} title="Pickup & Return" text="Airport concierge, vehicle access, parking, and return details." href="/pickup" />
          <GuideCard icon={ShieldCheck} title="Help & Emergency" text="Roadside help, towing, incident documentation, and urgent support." href="/emergency" />
        </div>
      </section>
      <Footer />
    </main>
  );
}

function GuideSection({ id, title, image, children }: { id: string; title: string; image?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="px-6 pb-16 md:px-16">
      <div className={`rounded-3xl border border-white/10 bg-white/[0.04] p-8 md:p-10 ${image ? "grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center" : ""}`}>
        <div>
          <h2 className="mb-5 text-3xl font-bold">{title}</h2>
          <div className="max-w-4xl space-y-5 leading-8 text-white/75">{children}</div>
        </div>
        {image && <Image src={image} alt={title} width={1200} height={900} className="aspect-video w-full rounded-2xl object-cover" />}
      </div>
    </section>
  );
}
