import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ClipboardCheck, Route, Sunrise, SunSnow, type LucideIcon } from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import JourneyHero from "../../components/JourneyHero";
import DriveElevatedCallout from "../../components/DriveElevatedCallout";

const canonical = "https://www.driveelevated.com/journeys/tahoe";
const hero = "/images/journeys/tahoe/rivian-lake-tahoe.jpeg";
const emeraldBayImage = "/images/journeys/tahoe/emerald-bay-window.jpeg";
const heavenlyImage = "/images/journeys/tahoe/heavenly-winter-view.jpeg";

export const metadata: Metadata = {
  title: "Lake Tahoe Scenic Drive from Sacramento | Drive Elevated",
  description:
    "A curated Lake Tahoe road trip from Sacramento with North Shore routes via I-80, a scenic Highway 49 and 20 option, South Shore via Highway 50, Emerald Bay, and four-season driving guidance.",
  alternates: { canonical },
  openGraph: {
    type: "article",
    url: canonical,
    title: "Signature Journey 002: The Road to Lake Tahoe",
    description: "Two routes. Four seasons. One unforgettable arrival into Lake Tahoe.",
    images: [{ url: hero, width: 1200, height: 630, alt: "Drive Elevated Rivian R1S beside Lake Tahoe" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Road to Lake Tahoe | Drive Elevated",
    description: "A curated Sacramento-to-Tahoe drive through the Sierra.",
    images: [hero],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${canonical}#article`,
      headline: "The Road to Lake Tahoe",
      description: "A curated Sacramento-to-Lake Tahoe journey covering North Shore, South Shore, Emerald Bay and four-season Sierra driving.",
      image: [`https://www.driveelevated.com${hero}`],
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      author: { "@type": "Person", name: "JR Cardoza" },
      publisher: {
        "@type": "Organization",
        "@id": "https://www.driveelevated.com/#organization",
        name: "Drive Elevated",
        logo: { "@type": "ImageObject", url: "https://www.driveelevated.com/images/logo-transparent.png" },
      },
      about: [
        { "@type": "Place", name: "Lake Tahoe" },
        { "@type": "Place", name: "Sacramento" },
        { "@type": "Thing", name: "Scenic driving" },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.driveelevated.com" },
        { "@type": "ListItem", position: 2, name: "Journeys", item: "https://www.driveelevated.com/#journeys" },
        { "@type": "ListItem", position: 3, name: "Lake Tahoe", item: canonical },
      ],
    },
  ],
};

const routes = [
  {
    label: "North Shore · Direct",
    title: "I-80 to Truckee",
    route: "Sacramento / Rocklin → Auburn → Donner Summit → Truckee",
    text: "The clear choice when reaching Tahoe City, Kings Beach, Incline Village or Sand Harbor efficiently matters. From Truckee, CA-89 follows the Truckee River toward Olympic Valley and Tahoe City; CA-267 reaches Northstar, Kings Beach and the Nevada side.",
    best: "Best for an efficient North Shore arrival",
  },
  {
    label: "North Shore · Scenic",
    title: "Highways 49 & 20",
    route: "Auburn → Nevada City → CA-20 → I-80 → Truckee",
    text: "Leave I-80 in Auburn for foothill curves, historic towns, forest and a gradual entrance into the Sierra. This is one of JR’s favorite sports-car routes—longer, more involving, and highly dependent on weather and road conditions.",
    best: "Best when the road is part of the day",
  },
  {
    label: "South Shore",
    title: "Highway 50",
    route: "Sacramento → Placerville → South Lake Tahoe → Emerald Bay",
    text: "The natural South Shore approach. Gold Country gives way to canyon walls, granite, forest and cooler air before South Lake Tahoe opens the door to Emerald Bay, Fallen Leaf Lake and Heavenly.",
    best: "Best for South Shore and Emerald Bay",
  },
];

const vehicles = [
  { name: "Corvette Stingray Convertible", href: "/vehicles/corvette", text: "Clear, dry late-spring through fall roads. Open-air Sierra drama, with winter left to a more suitable vehicle." },
  { name: "BMW M4 Competition Convertible xDrive", href: "/vehicles/bmw-m4", text: "Refined mountain touring and winding-road balance. xDrive helps traction, but tires and conditions still decide winter suitability." },
  { name: "Rivian R1S", href: "/vehicles/rivian", text: "Family space, gear capacity and year-round potential with deliberate mountain charging planning." },
  { name: "GMC HUMMER EV 3X", href: "/vehicles/hummer-ev", text: "Large cargo capability and a dramatic Sky Panel experience when weather allows. Plan charging and never treat snow as consequence-free." },
];

export default function TahoeJourneyPage() {
  return (
    <main className="min-h-screen bg-[#020407] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <JourneyHero
        number="002"
        title="The Road to Lake Tahoe"
        subtitle="Two routes. Four seasons. One unforgettable arrival."
        image={hero}
        imageClassName="object-cover object-[58%_center] sm:object-[55%_center] lg:object-center"
      />

      <section className="px-6 py-20 md:px-16">
        <div className="mx-auto max-w-5xl">
          <p className="mb-5 text-sm uppercase tracking-[0.45em] text-[#d6a85f]">Into the Sierra</p>
          <h2 className="mb-8 text-4xl font-bold md:text-5xl">Tahoe is not somewhere you should simply arrive.</h2>
          <div className="space-y-6 text-lg leading-9 text-white/75">
            <p>It is somewhere you should feel yourself getting closer to. Sacramento gives way to foothills. The road climbs. The temperature drops. Pine replaces pavement and suburbia. Then, after enough anticipation, the lake appears.</p>
            <p>There is no single correct route. Choose the shore that fits your trip, begin early, and leave enough space for a coffee, a mountain town, or a view you did not plan.</p>
          </div>
          <DriveElevatedCallout title="The Tahoe Mindset"><p>Choose the lake, mountains, beaches, trails, overlooks and mountain air over another ordinary hour indoors.</p></DriveElevatedCallout>
        </div>
      </section>

      <TahoeAtAGlance items={[
        { title: "Best Start", text: "Leave early. Beat Sierra traffic.", icon: Sunrise },
        { title: "Choose First", text: "North Shore or South Shore.", icon: Route },
        { title: "Four Seasons", text: "Beautiful year-round. Conditions matter.", icon: SunSnow },
        { title: "Before Leaving", text: "Check roads, weather, charging & access.", icon: ClipboardCheck },
      ]} />

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Choose Your Approach" title="Three routes. Three different experiences." text="These routes do not compete. The right one depends on your destination, season, schedule, and how much of the day you want to give to the road." />
          <div className="grid gap-6 lg:grid-cols-3">
            {routes.map((route) => (
              <article key={route.title} className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-7">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6a85f]">{route.label}</p>
                <h3 className="mb-4 text-2xl font-bold">{route.title}</h3>
                <p className="mb-5 border-l-2 border-[#d6a85f] pl-4 leading-7 text-white/85">{route.route}</p>
                <p className="mb-6 flex-1 leading-8 text-white/70">{route.text}</p>
                <p className="text-sm uppercase tracking-[0.16em] text-[#d6a85f]">{route.best}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <EditorialBand eyebrow="North Shore · The Direct Way" title="Let I-80 do its job—but do not let it rush you.">
        <p>Leave Sacramento or Rocklin early. Auburn, Colfax and the upper foothills mark the steady climb toward Donner Summit. Near Truckee, the landscape finally feels alpine.</p>
        <p>For Tahoe City, CA-89 follows the Truckee River past Olympic Valley and into the lake basin. For Kings Beach, Crystal Bay, Incline Village or Sand Harbor, CA-267 is the more natural North Shore entry. Use current navigation and road information; mountain conditions can make the preferred route change.</p>
      </EditorialBand>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <StopCard label="Before the Climb" title="Baked & Brewed · Auburn" time="30–45 minutes" image="/images/journeys/tahoe/baked-and-brewed.png" imageAlt="Baked and Brewed in historic downtown Auburn"><p>Coffee, breakfast and baked goods in Downtown Auburn&apos;s historic setting. A good place to stop before the road starts climbing.</p></StopCard>
          <StopCard label="High Sierra" title="Donner & Truckee" time="30–60 minutes" image="/images/journeys/tahoe/nevada-city.png" imageAlt="Historic downtown Truckee in the Sierra Nevada"><p>At <External href="https://www.parks.ca.gov/?page_id=503">Donner Memorial State Park</External>, California history and mountain scenery intersect. Continue to Historic Downtown Truckee for a final walk before Tahoe. Burger Me! is an optional tourism-supported lunch stop, not a personal owner recommendation.</p></StopCard>
        </div>
      </section>

      <EditorialBand eyebrow="North Shore · The Scenic Way" title="A favorite sports-car road, when the mountain agrees.">
        <p>From Auburn, CA-49 reaches Grass Valley and Nevada City before CA-20 turns east. The road winds through foothills, forest and mountain communities, reconnecting with I-80 near the high Sierra.</p>
        <p>In the Corvette or BMW, the pleasure is precision and open air—not speed. Drive within sight distance, expect cyclists and changing surfaces, and let faster traffic pass safely.</p>
        <DriveElevatedCallout title="Weather Decides"><p>This route can be inappropriate in winter or severe weather. Snow, chain controls and closures override the itinerary. AWD does not remove winter risk.</p></DriveElevatedCallout>
      </EditorialBand>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2">
          <StopCard label="Scenic Route Pause" title="Nevada City" time="30–45 minutes" image="/images/journeys/tahoe/historic-truckee.png" imageAlt="Nevada City along the scenic North Shore Tahoe route"><p>Park and walk. Historic, artistic and distinctly different from the surrounding foothills, the town creates a useful pause before Highway 20 enters the trees.</p></StopCard>
          <StopCard label="In the Pines" title="Harmony Ridge — Five Mile House" time="20–45 minutes" image="/images/journeys/tahoe/harmony-ridge.png" imageAlt="Harmony Ridge Five Mile House surrounded by Sierra forest"><p>A worthwhile place to stop, stretch, eat if needed, and let the tall trees, cooler air and peaceful mountain setting become part of the trip.</p></StopCard>
        </div>
      </section>

      <EditorialBand eyebrow="South Shore · Highway 50" title="The landscape changes before the destination does.">
        <p>Start in Sacramento—optionally with <Link href="/journeys/napa" className="text-[#d6a85f]">Temple Coffee from Journey 001</Link>—then follow Highway 50 through El Dorado Hills, Cameron Park and Placerville.</p>
        <p>Historic Placerville deserves 30–45 minutes when time permits. Walk Main Street, stretch your legs and notice its Gold Rush history before continuing into canyon, granite and forest. As elevation builds, the air cools and mountain water sometimes appears beside the road. That transition deserves breathing room.</p>
      </EditorialBand>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-[#d6a85f]/35 bg-[#11100c]">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr]">
            <div className="relative min-h-[360px]">
              <Image
                src={emeraldBayImage}
                alt="Emerald Bay seen through a stone-framed window on Fannette Island"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />
            </div>
            <div className="p-8 md:p-12">
              <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d6a85f]">The Non-Negotiable</p>
              <h2 className="mb-6 text-4xl font-bold md:text-5xl">Emerald Bay</h2>
              <div className="space-y-5 text-lg leading-9 text-white/75">
                <p>If you have time for one essential first-time Tahoe experience, make it this. The water color, trees, elevation and quiet separation from the busier shoreline make the landscape feel complete.</p>
                <p>The overlooks deliver extraordinary views without the full descent. Vikingsholm is different: the trail is about one mile each way and loses roughly 500 feet going down, which must be climbed on the return.</p>
                <p>Parking is very limited. Arrive early or later in the afternoon when possible, and check <External href="https://www.parks.ca.gov/?page_id=506">California State Parks</External> for current access and restrictions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Once You Arrive" title="Choose Tahoe itself." text="Do less, stay outside longer, and let one shore form the shape of the day." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Experience title="Tahoe City & Sunnyside" label="North Shore" image="/images/journeys/tahoe/sunnyside.png" imageAlt="Sunnyside on Lake Tahoe's West Shore"><p>Tahoe City opens the Truckee River, West Shore and lake access. Sunnyside Restaurant & Lodge is an owner-recommended place to slow down and spend time beside the lake.</p></Experience>
            <Experience title="Sand Harbor" label="Nevada Side" image="/images/journeys/tahoe/sand-harbor.png" imageAlt="Clear water and granite boulders at Sand Harbor on Lake Tahoe"><p>Clear water, granite boulders and classic Tahoe scenery. Seasonal vehicle-entry reservations apply during peak months; check <External href="https://parks.nv.gov/about/frequently-asked-questions/sand-harbor-reservations">Nevada State Parks</External> before you go.</p></Experience>
            <Experience title="Truckee River Float" label="Summer" image="/images/journeys/tahoe/truckee-river-float.png" imageAlt="Cyclists and rafters beside the Truckee River near Tahoe City" imageClassName="scale-[1.02]"><p>The classic Tahoe City-to-River Ranch float is a relaxed seasonal outing, generally around two to three hours depending on river conditions. Confirm current operation and water conditions before planning around it.</p></Experience>
            <Experience title="Fallen Leaf Lake" label="Quieter South Shore" image="/images/journeys/tahoe/fallen-leaf-lake.png" imageAlt="Paddleboarder on Fallen Leaf Lake beneath Mt. Tallac"><p>A calmer mountain setting and a different perspective from Tahoe itself. Keep it optional; the value is quiet, not another box to check.</p></Experience>
            <Experience title="Mt. Tallac" label="Serious Hiker" image="/images/journeys/tahoe/mt-tallac.png" imageAlt="Hiker overlooking Lake Tahoe from the Mt. Tallac trail" imagePosition="65% center"><p>A strenuous, roughly ten-mile mountain day with major elevation gain—not a casual walk. Research current trail, weather, permit and seasonal conditions before attempting it.</p></Experience>
            <Experience title="Heavenly Gondola" label="Tahoe from Above" image={heavenlyImage} imageAlt="Snow-covered mountains and Lake Tahoe seen from high above Heavenly"><p>An elevated lake view for non-hikers and skiers too. Operations are weather- and season-dependent, so check <External href="https://www.skiheavenly.com/explore-the-resort/about-the-resort/hours-of-operation.aspx">Heavenly&apos;s current schedule</External>.</p></Experience>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl rounded-[2rem] border border-[#d6a85f]/40 bg-[#d6a85f]/10 p-8 md:p-12">
          <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d6a85f]">One-Day Tahoe</p>
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">Start early. Pick a shore. Leave room to stop.</h2>
          <p className="mb-8 max-w-4xl text-lg leading-9 text-white/80">Trying to “do all of Tahoe” in one day turns the experience into traffic and windshield time. For a first visit, build a relaxed day around Emerald Bay—or commit to a North Shore rhythm.</p>
          <div className="grid gap-6 md:grid-cols-2">
            <DayPlan title="South Shore">Sacramento → Placerville → South Lake → Emerald Bay → optional Fallen Leaf Lake or Heavenly → dinner / return</DayPlan>
            <DayPlan title="North Shore">Sacramento → Truckee → Tahoe City → Truckee River or Sunnyside → Incline / Sand Harbor → return</DayPlan>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl">
          <SectionHeader eyebrow="Four Vehicles · Four Ways" title="Match the vehicle to the season and the trip." text="The destination matters, but the right vehicle changes how the Sierra feels along the way." />
          <div className="mb-8 overflow-hidden rounded-3xl border border-white/10">
            <Image src="/images/journeys/tahoe/rivian-forest.jpeg" alt="Drive Elevated Rivian R1S on a forest road" width={1182} height={665} sizes="(max-width: 1280px) 100vw, 1152px" className="aspect-video w-full object-cover object-center" />
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {vehicles.map((vehicle) => (
              <Link key={vehicle.name} href={vehicle.href} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d6a85f]/50">
                <h3 className="mb-3 text-2xl font-bold">{vehicle.name}</h3>
                <p className="mb-5 leading-8 text-white/70">{vehicle.text}</p>
                <span className="font-semibold text-[#d6a85f]">View vehicle guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <EditorialBand eyebrow="The Open-Air Moment" title="Open the roof when the weather allows.">
        <p>Put the Corvette or BMW top down, or remove the HUMMER&apos;s Sky Panels. Feel the temperature change while climbing. Smell the pine. Hear the mountain environment.</p>
        <p className="text-2xl font-semibold text-white">Tahoe deserves more than a windshield.</p>
      </EditorialBand>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-6xl grid gap-6 lg:grid-cols-3">
          <Season title="Winter" accent>
            <p>Leave very early and consider returning early. Weather changes quickly, roads close and chain controls occur. Carry a backup plan and never drive around a control or closure.</p>
            <p>Check <External href="https://quickmap.dot.ca.gov/">Caltrans QuickMap</External>, weather, chain controls, destination operations and charging before departure. AWD does not cancel traction requirements.</p>
          </Season>
          <Season title="Summer">
            <p>Drive when everyone else is not. Early starts, flexibility and fewer fixed commitments protect the day from traffic.</p>
            <p>Beaches, rafting, hiking, open-air driving and long daylight make summer remarkable, but access and closures can still change.</p>
          </Season>
          <Season title="Late Spring & Fall">
            <p>Cooler air, occasional lighter crowds and superb open-roof weather can make the shoulder seasons special.</p>
            <p>Conditions are also less predictable. Check the forecast and road status before committing to the route.</p>
          </Season>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-black/30 md:grid-cols-[0.9fr_1.1fr] md:items-stretch">
          <div className="relative aspect-[4/3] md:aspect-auto md:min-h-[360px]">
            <Image src="/images/journeys/tahoe/ikedas-auburn.png" alt="Ikeda's California Country Market in Auburn" fill sizes="(max-width: 768px) 100vw, 42vw" className="object-cover object-center" />
          </div>
          <div className="p-8 md:p-10">
            <p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d6a85f]">One Last Stop · Auburn</p>
            <h2 className="mb-5 text-3xl font-bold">Ikeda&apos;s California Country Market</h2>
            <div className="space-y-5 text-lg leading-9 text-white/75">
              <p>A Drive Elevated return ritual: burgers, sandwiches, pies and a market full of interesting specialty foods, conveniently close to I-80.</p>
              <p>JR especially likes the burgers and taking time to browse the market. It is often busy—which is part of why it works better as a flexible last stop than a rigid appointment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 pb-20 md:px-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-sm uppercase tracking-[0.45em] text-[#d6a85f]">From the Driver&apos;s Seat</p>
          <h2 className="mb-7 text-4xl font-bold md:text-5xl">Do not spend Tahoe indoors by accident.</h2>
          <div className="space-y-5 text-lg leading-9 text-white/75">
            <p>If the choice is another hour browsing stores or another hour on a beach, beside the river, among the trees, on a trail or watching the lake—choose Tahoe itself.</p>
            <p>The goal is not to say, “We saw Lake Tahoe.” It is to say, “We experienced the journey into Tahoe.”</p>
          </div>
          <p className="mt-8 text-[#d6a85f]">— JR Cardoza, Drive Elevated</p>
        </div>
      </section>

      <section className="px-6 pb-24 md:px-16">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          <LinkCard href="/journeys/napa" title="Journey 001 · Napa Valley" text="Trade granite and pine for wetlands, vineyards and Silverado Trail." />
          <LinkCard href="/guest-guide" title="Guest Guide" text="Vehicle controls, trip preparation, luggage and support." />
          <LinkCard href="/pickup" title="Pickup & Return" text="Sacramento airport concierge and trip logistics." />
        </div>
      </section>
      <Footer />
    </main>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return <div className="mb-9"><p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d6a85f]">{eyebrow}</p><h2 className="mb-5 text-4xl font-bold md:text-5xl">{title}</h2><p className="max-w-4xl text-lg leading-9 text-white/70">{text}</p></div>;
}

function TahoeAtAGlance({ items }: { items: { title: string; text: string; icon: LucideIcon }[] }) {
  return <section className="px-6 pb-20 md:px-16"><div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-4">{items.map(({ title, text, icon: Icon }) => <div key={title} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6"><Icon className="mb-5 h-9 w-9 text-[#d6a85f]" strokeWidth={1.5} aria-hidden="true" /><h3 className="mb-3 text-lg font-bold text-[#d6a85f]">{title}</h3><p className="leading-7 text-white/70">{text}</p></div>)}</div></section>;
}

function EditorialBand({ eyebrow, title, children }: { eyebrow: string; title: string; children: React.ReactNode }) {
  return <section className="px-6 pb-20 md:px-16"><div className="mx-auto max-w-6xl rounded-3xl border border-white/10 bg-black/30 p-8 md:p-10"><p className="mb-4 text-sm uppercase tracking-[0.4em] text-[#d6a85f]">{eyebrow}</p><h2 className="mb-6 text-4xl font-bold md:text-5xl">{title}</h2><div className="max-w-5xl space-y-5 text-lg leading-9 text-white/75">{children}</div></div></section>;
}

function StopCard({ label, title, time, image, imageAlt, children }: { label: string; title: string; time: string; image: string; imageAlt: string; children: React.ReactNode }) {
  return <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"><div className="relative aspect-[4/3] sm:aspect-[16/9]"><Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-center" /></div><div className="p-7"><p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6a85f]">{label}</p><h3 className="mb-4 text-2xl font-bold">{title}</h3><div className="mb-5 leading-8 text-white/70">{children}</div><p className="text-sm uppercase tracking-[0.16em] text-[#d6a85f]">Allow {time}</p></div></article>;
}

function Experience({ label, title, image, imageAlt, imagePosition = "center", imageClassName = "", children }: { label: string; title: string; image: string; imageAlt: string; imagePosition?: string; imageClassName?: string; children: React.ReactNode }) {
  return <article className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04]"><div className="relative aspect-[4/3] overflow-hidden"><Image src={image} alt={imageAlt} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className={`object-cover ${imageClassName}`} style={{ objectPosition: imagePosition }} /></div><div className="p-7"><p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-[#d6a85f]">{label}</p><h3 className="mb-4 text-2xl font-bold">{title}</h3><div className="leading-8 text-white/70">{children}</div></div></article>;
}

function DayPlan({ title, children }: { title: string; children: React.ReactNode }) {
  return <div className="rounded-2xl border border-[#d6a85f]/30 bg-black/20 p-6"><h3 className="mb-3 text-xl font-bold text-[#d6a85f]">{title}</h3><p className="leading-8 text-white/75">{children}</p></div>;
}

function Season({ title, accent = false, children }: { title: string; accent?: boolean; children: React.ReactNode }) {
  return <article className={`rounded-3xl border p-7 ${accent ? "border-[#d6a85f]/40 bg-[#d6a85f]/10" : "border-white/10 bg-white/[0.04]"}`}><h2 className="mb-5 text-3xl font-bold">{title}</h2><div className="space-y-4 leading-8 text-white/75">{children}</div></article>;
}

function LinkCard({ href, title, text }: { href: string; title: string; text: string }) {
  return <Link href={href} className="rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition hover:border-[#d6a85f]/50"><h3 className="mb-3 text-2xl font-bold">{title}</h3><p className="mb-5 leading-8 text-white/70">{text}</p><span className="font-semibold text-[#d6a85f]">Open →</span></Link>;
}

function External({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-[#d6a85f] underline decoration-[#d6a85f]/40 underline-offset-4">{children}</a>;
}
