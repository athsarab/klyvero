import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { ContactForm } from "./contact-form";
import { Navigation } from "./navigation";
import { FooterSection } from "./footer-section";
import { getWhatsAppUrl } from "@/lib/site-config";

type ProductKey = "restaurant" | "salon";

type Project = {
  name: string;
  type: string;
  kind: ProductKey | "website";
  summary: string;
  deliverables: string[];
};

const projects: Project[] = [
  {
    name: "Table & Tide",
    type: "Restaurant website & POS concept",
    kind: "restaurant",
    summary:
      "A connected restaurant experience concept, from a clear online menu to a calmer order and kitchen workflow.",
    deliverables: ["Restaurant website", "Order management", "Kitchen workflow"],
  },
  {
    name: "Studio Luma",
    type: "Salon booking & POS concept",
    kind: "salon",
    summary:
      "A salon management concept that brings appointments, client notes and checkout into one considered experience.",
    deliverables: ["Appointment booking", "Client records", "Salon checkout"],
  },
  {
    name: "Fieldnotes Market",
    type: "Business website & web app concept",
    kind: "website",
    summary:
      "A modern storefront and lightweight operations dashboard concept for an independent retail business.",
    deliverables: ["Responsive website", "Product catalogue", "Operations dashboard"],
  },
];

const productDetails: Record<
  ProductKey,
  {
    name: string;
    shortName: string;
    eyebrow: string;
    headline: string;
    description: string;
    features: { title: string; description: string }[];
    workflow: string[];
  }
> = {
  restaurant: {
    name: "Restaurant POS",
    shortName: "Restaurant",
    eyebrow: "For restaurants, cafes and food businesses",
    headline: "A better way to run service.",
    description:
      "Bring orders, tables, menu updates and kitchen coordination into one practical system designed around the pace of your restaurant.",
    features: [
      { title: "Orders that stay in sync", description: "Keep order details clear from the counter or table through to preparation." },
      { title: "A menu you can manage", description: "Organise menu items, categories and availability in one place." },
      { title: "A clearer service view", description: "See active orders and table activity without juggling separate tools." },
      { title: "Useful day-to-day reports", description: "Review sales and operations with information your team can act on." },
    ],
    workflow: ["Take and organise orders", "Keep the kitchen informed", "Review the day and prepare for the next"],
  },
  salon: {
    name: "Salon POS",
    shortName: "Salon",
    eyebrow: "For salons, studios and independent stylists",
    headline: "More time for your clients.",
    description:
      "Bring appointment planning, client details, staff schedules and checkout together in a thoughtful salon management experience.",
    features: [
      { title: "Appointment planning", description: "Keep the daily schedule visible and make it easier to manage bookings." },
      { title: "Client details in reach", description: "Keep useful visit notes and service preferences together." },
      { title: "Staff and services", description: "Organise team availability, service options and appointment assignments." },
      { title: "A smoother checkout", description: "Move from completed service to payment with less back-and-forth." },
    ],
    workflow: ["Plan the appointment book", "Welcome clients with context", "Complete services and checkout"],
  },
};

function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      {children}
      <FooterSection />
    </main>
  );
}

function PageHero({
  eyebrow,
  title,
  description,
  primaryHref = "/contact",
  primaryLabel = "Start a project",
  secondaryHref,
  secondaryLabel,
}: {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="relative border-b border-foreground/10 pt-36 pb-20 lg:pt-48 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <p className="mb-7 inline-flex items-center gap-3 font-mono text-sm text-muted-foreground">
          <span className="h-px w-8 bg-foreground/30" />
          {eyebrow}
        </p>
        <h1 className="max-w-5xl font-display text-5xl leading-[0.98] tracking-tight sm:text-6xl lg:text-8xl">
          {title}
        </h1>
        <div className="mt-9 grid gap-8 lg:grid-cols-2 lg:items-end">
          <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground lg:text-xl">
            {description}
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            {primaryHref.startsWith("https://") ? (
              <a
                href={primaryHref}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm text-background transition-colors hover:bg-foreground/85"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            ) : (
              <Link
                href={primaryHref}
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm text-background transition-colors hover:bg-foreground/85"
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            )}
            {secondaryHref && secondaryLabel && (
              <Link
                href={secondaryHref}
                className="inline-flex h-12 items-center justify-center rounded-full border border-foreground/20 px-6 text-sm transition-colors hover:bg-foreground/5"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-3xl lg:mb-16">
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
        {eyebrow}
      </p>
      <h2 className="font-display text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {description && (
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}

function ProductPreview({
  kind,
  compact = false,
}: {
  kind: ProductKey | "website";
  compact?: boolean;
}) {
  const isRestaurant = kind === "restaurant";
  const isSalon = kind === "salon";
  const title = isRestaurant ? "Service overview" : isSalon ? "Today’s schedule" : "Store overview";
  const labels = isRestaurant
    ? ["Open orders", "Tables in service", "Menu items"]
    : isSalon
      ? ["Today’s appointments", "Clients checked in", "Services"]
      : ["Orders this week", "Products listed", "Open tasks"];
  const values = isRestaurant ? ["08", "12", "36"] : isSalon ? ["14", "06", "18"] : ["42", "28", "05"];
  const navigation = isRestaurant
    ? ["Overview", "Orders", "Tables", "Menu", "Reports"]
    : isSalon
      ? ["Overview", "Calendar", "Clients", "Services", "Team"]
      : ["Overview", "Orders", "Products", "Customers", "Settings"];

  return (
    <div className={`overflow-hidden border border-foreground/10 bg-white text-slate-900 shadow-[0_24px_80px_rgba(15,23,42,0.10)] ${compact ? "" : "w-full"}`}>
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-slate-400">
          Illustrative interface · sample data
        </span>
      </div>
      <div className="grid min-h-[280px] grid-cols-[90px_1fr] sm:min-h-[330px] sm:grid-cols-[150px_1fr]">
        <aside className="border-r border-slate-100 bg-slate-50 p-3 sm:p-5">
          <div className="mb-6 flex items-center gap-2">
            <span className="h-6 w-6 rounded-md bg-indigo-600" />
            <span className="hidden text-xs font-semibold sm:block">Klyvero</span>
          </div>
          <div className="space-y-2">
            {navigation.map((item, index) => (
              <div
                key={item}
                className={`rounded-md px-2 py-2 text-[10px] sm:px-3 sm:text-xs ${index === 0 ? "bg-indigo-50 font-medium text-indigo-700" : "text-slate-500"}`}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>
        <div className="min-w-0 p-4 sm:p-7">
          <div className="mb-5 flex items-start justify-between gap-2">
            <div>
              <p className="text-[10px] uppercase tracking-[0.15em] text-slate-400">Workspace</p>
              <h3 className="mt-1 text-base font-semibold sm:text-xl">{title}</h3>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[9px] text-emerald-700 sm:text-[10px]">Preview</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {labels.map((label, index) => (
              <div key={label} className="min-w-0 border border-slate-100 p-2.5 sm:p-4">
                <p className="truncate text-[8px] text-slate-400 sm:text-[10px]">{label}</p>
                <p className="mt-2 text-lg font-semibold sm:text-2xl">{values[index]}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border border-slate-100 p-3 sm:mt-5 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-medium sm:text-xs">Activity</span>
              <span className="text-[9px] text-slate-400">Sample view</span>
            </div>
            <div className="flex h-16 items-end gap-1.5 sm:h-24 sm:gap-2">
              {[30, 52, 40, 68, 46, 82, 61, 72, 48, 90, 62, 76].map((height, index) => (
                <div
                  key={index}
                  className={`flex-1 rounded-t-sm ${index === 9 ? "bg-indigo-500" : "bg-indigo-100"}`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 text-[9px] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Concept preview — not a live product screenshot
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceCards() {
  const services = [
    { number: "01", title: "Professional business websites", text: "Distinctive, responsive websites with thoughtful content structure and clear calls to action.", href: "/services#business-websites" },
    { number: "02", title: "Restaurant POS & management", text: "Order, table, menu and kitchen workflows shaped for the pace of food service.", href: "/products/restaurant-pos" },
    { number: "03", title: "Salon POS & appointments", text: "Appointment, client, staff and checkout tools for salons and independent studios.", href: "/products/salon-pos" },
    { number: "04", title: "Custom web applications", text: "Purpose-built web software that fits your process instead of forcing a new one.", href: "/services#custom-applications" },
  ];

  return (
    <div className="grid gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-2">
      {services.map((service) => (
        <Link
          key={service.number}
          href={service.href}
          className="group bg-background p-7 transition-colors hover:bg-foreground/[0.025] sm:p-9"
        >
          <div className="mb-9 flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">{service.number}</span>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-foreground" />
          </div>
          <h3 className="font-display text-2xl tracking-tight sm:text-3xl">{service.title}</h3>
          <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">{service.text}</p>
        </Link>
      ))}
    </div>
  );
}

function PortfolioCards({ limit }: { limit?: number }) {
  const shownProjects = limit ? projects.slice(0, limit) : projects;

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {shownProjects.map((project) => (
        <article key={project.name} className="group">
          <div className="relative mb-6 overflow-hidden border border-foreground/10 bg-[#f0eff5] p-3 transition-transform duration-500 group-hover:-translate-y-1 sm:p-5">
            <ProductPreview kind={project.kind} compact />
          </div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.15em] text-muted-foreground">{project.type}</p>
              <h3 className="font-display text-2xl">{project.name}</h3>
            </div>
            <span className="shrink-0 border border-foreground/15 px-2 py-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Concept</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.deliverables.map((item) => (
              <span key={item} className="border border-foreground/10 px-2.5 py-1 text-[10px] text-muted-foreground">{item}</span>
            ))}
          </div>
          <p className="mt-5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">Illustrative interface preview · sample project</p>
        </article>
      ))}
    </div>
  );
}

export function HomeShowcase() {
  return (
    <>
      <section id="products" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro
            eyebrow="Products"
            title="Practical software for hands-on businesses."
            description="Purpose-built point-of-sale and management experiences for the people serving customers every day."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {(["restaurant", "salon"] as const).map((kind) => {
              const product = productDetails[kind];
              return (
                <article key={kind} className="border border-foreground/10 p-5 sm:p-7">
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground">{product.shortName} system</span>
                    <Link href={`/products/${kind === "restaurant" ? "restaurant-pos" : "salon-pos"}`} className="inline-flex items-center gap-2 text-sm group">
                      Explore product <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                  <ProductPreview kind={kind} compact />
                  <h3 className="mt-6 font-display text-3xl">{product.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                  <Link href={`/products/${kind === "restaurant" ? "restaurant-pos" : "salon-pos"}#demo`} className="mt-5 inline-flex items-center gap-2 text-sm underline underline-offset-4">
                    Request a live demo <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="border-y border-foreground/10 bg-foreground/[0.02] py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <div className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionIntro
              eyebrow="Selected work"
              title="Ideas, shaped into useful experiences."
              description="A preview of the kinds of digital experiences Klyvero can build. These concept projects use illustrative interface screens and sample content—not client case studies."
            />
            <Link href="/portfolio" className="mb-12 inline-flex shrink-0 items-center gap-2 text-sm group">
              View portfolio <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <PortfolioCards limit={2} />
        </div>
      </section>
      <section className="py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-6 lg:grid-cols-2 lg:items-center lg:px-12">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">A technology partner</p>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">Good software starts with understanding your business.</h2>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-muted-foreground">Klyvero pairs thoughtful design with practical engineering. We focus on clear communication, useful details and software your team can keep using as it grows.</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">Meet Klyvero <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}

export function ServicesPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Services · Strategy, design & development"
        title="Digital tools that make business work better."
        description="From a professional business website to a custom application, Klyvero creates digital experiences around your customers, your team and the way you work."
        secondaryHref="/portfolio"
        secondaryLabel="Explore our work"
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro eyebrow="What we build" title="The right solution for your next step." />
          <ServiceCards />
        </div>
      </section>
      <section className="border-y border-foreground/10 bg-foreground/[0.02] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:px-12">
          <div id="business-websites">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Websites</p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Make a strong first impression—and a clear next step.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">We design and develop professional websites with responsive layouts, considered content and clear calls to action. Each site is shaped around your brand and built to be easy to navigate.</p>
          </div>
          <div id="custom-applications">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Custom software</p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">Turn a repetitive process into a useful tool.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">When off-the-shelf tools do not fit, we can build a web application around your workflows, data and team. We plan the core experience with you before moving into implementation.</p>
          </div>
        </div>
      </section>
      <section className="py-20 text-center lg:py-28">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Have something in mind?</p>
        <h2 className="mx-auto mt-5 max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">Let’s work out what your business needs.</h2>
        <Link href="/contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm text-background">Tell us about your project <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </PageShell>
  );
}

export function ProductsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Products · Software for service businesses"
        title="Less juggling. More focus on your customers."
        description="Explore Klyvero’s restaurant and salon POS concepts, built to bring everyday business workflows into a clearer, more connected experience."
        primaryHref="/products/restaurant-pos"
        primaryLabel="Restaurant POS"
        secondaryHref="/products/salon-pos"
        secondaryLabel="Salon POS"
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro eyebrow="Klyvero business systems" title="Designed for the rhythm of your work." />
          <div className="grid gap-8 lg:grid-cols-2">
            {(["restaurant", "salon"] as const).map((kind) => {
              const product = productDetails[kind];
              const slug = kind === "restaurant" ? "restaurant-pos" : "salon-pos";
              return (
                <article key={kind} className="border border-foreground/10 p-5 sm:p-8">
                  <ProductPreview kind={kind} />
                  <p className="mt-8 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">{product.eyebrow}</p>
                  <h2 className="mt-3 font-display text-3xl sm:text-4xl">{product.name}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
                  <Link href={`/products/${slug}`} className="mt-6 inline-flex items-center gap-2 text-sm underline underline-offset-4">Explore {product.shortName} POS <ArrowRight className="h-4 w-4" /></Link>
                </article>
              );
            })}
          </div>
          <p className="mt-8 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Product interface previews are illustrative concepts and do not represent live customer data.</p>
        </div>
      </section>
    </PageShell>
  );
}

export function PortfolioPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Portfolio · Illustrative project concepts"
        title="A glimpse of what thoughtful software can look like."
        description="These sample projects show how Klyvero approaches digital products for restaurants, salons and growing businesses. Replace them with real project screenshots and details as they become available."
        primaryHref="/contact"
        primaryLabel="Create something together"
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro
            eyebrow="Concept work"
            title="Useful experiences, considered from every angle."
            description="Each preview below is sample interface content created to demonstrate a possible direction. These are not completed client engagements or production software."
          />
          <PortfolioCards />
        </div>
      </section>
    </PageShell>
  );
}

export function AboutPage() {
  const principles = [
    { number: "01", title: "Start with the real problem", description: "The best solution comes from understanding the people, process and business behind the brief." },
    { number: "02", title: "Make the complex feel clear", description: "Good design helps people find their way through a task without adding unnecessary friction." },
    { number: "03", title: "Build for the next chapter", description: "We aim for maintainable, thoughtful foundations that can grow with the people who use them." },
  ];
  return (
    <PageShell>
      <PageHero
        eyebrow="About Klyvero"
        title="Engineering better business."
        description="Klyvero is a software company focused on practical digital experiences: professional websites, business management systems and custom web applications."
        secondaryHref="/services"
        secondaryLabel="Explore our services"
      />
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-2 lg:px-12">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Our point of view</p>
            <h2 className="font-display text-4xl leading-tight tracking-tight sm:text-5xl">Technology should help people do their best work.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>We build websites and business software with a practical purpose: make it easier to reach customers, manage the everyday and take the next step with confidence.</p>
            <p>Our work spans restaurant and salon systems as well as tailored web applications. Every project starts with listening, then moves through thoughtful design, careful development and a clear handover.</p>
          </div>
        </div>
      </section>
      <section className="border-y border-foreground/10 bg-foreground/[0.02] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro eyebrow="What guides us" title="A thoughtful way to build." />
          <div className="grid gap-px border border-foreground/10 bg-foreground/10 md:grid-cols-3">
            {principles.map((principle) => (
              <article key={principle.number} className="bg-background p-7 sm:p-9">
                <span className="font-mono text-xs text-muted-foreground">{principle.number}</span>
                <h3 className="mt-8 font-display text-2xl">{principle.title}</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">{principle.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 text-center lg:py-28">
        <h2 className="mx-auto max-w-3xl font-display text-4xl tracking-tight sm:text-5xl">Let’s move your business forward.</h2>
        <Link href="/contact" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-foreground px-6 text-sm text-background">Talk with Klyvero <ArrowRight className="h-4 w-4" /></Link>
      </section>
    </PageShell>
  );
}

export function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact · Project enquiries"
        title="Tell us what you’re looking to build."
        description="Share a little about your business and what you need. We’ll use your enquiry to start a focused conversation about the right next step."
        primaryHref="#project-enquiry"
        primaryLabel="Start an enquiry"
      />
      <section id="project-enquiry" className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-12">
          <div>
            <p className="mb-5 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">Project enquiry</p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">A good project starts with a conversation.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">Use the form to tell us what you have in mind. Submitting opens WhatsApp with your enquiry prepared so you can choose where to send it.</p>
            <a
              href={getWhatsAppUrl("Hi Klyvero, I would like to discuss a project.")}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 border-b border-foreground/30 pb-1 text-sm hover:border-foreground"
            >
              Continue directly in WhatsApp <ArrowUpRight className="h-4 w-4" />
            </a>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground">WhatsApp opens a ready-to-send message. Review it and choose the right chat before sending.</p>
          </div>
          <ContactForm />
        </div>
      </section>
    </PageShell>
  );
}

export function ProductLandingPage({ productKey }: { productKey: ProductKey }) {
  const product = productDetails[productKey];
  const demoText = `Hi Klyvero, I would like to request a live demo of the ${product.name}.`;
  const demoHref = getWhatsAppUrl(demoText);

  return (
    <PageShell>
      <PageHero
        eyebrow={product.eyebrow}
        title={product.headline}
        description={product.description}
        primaryHref={demoHref}
        primaryLabel={`Request a live ${product.shortName} demo`}
        secondaryHref="#product-details"
        secondaryLabel="See what’s included"
      />
      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:px-12">
          <ProductPreview kind={productKey} />
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">A concept preview</p>
            <h2 className="font-display text-4xl tracking-tight sm:text-5xl">One clearer view of your day.</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">Explore an illustrative interface showing how a focused system could bring your everyday work together. The screens use sample content and are not live production software.</p>
            <Link href={demoHref} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm underline underline-offset-4">Request a live product demo <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
      <section id="product-details" className="border-y border-foreground/10 bg-foreground/[0.02] py-20 lg:py-28">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
          <SectionIntro eyebrow={`${product.shortName} POS`} title="Built around the work that happens every day." />
          <div className="grid gap-px border border-foreground/10 bg-foreground/10 sm:grid-cols-2">
            {product.features.map((feature, index) => (
              <article key={feature.title} className="bg-background p-7 sm:p-9">
                <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-7 font-display text-2xl">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-6 lg:px-12">
          <SectionIntro eyebrow="A simple service flow" title="Keep the important steps connected." />
          <ol className="divide-y divide-foreground/10 border-y border-foreground/10">
            {product.workflow.map((step, index) => (
              <li key={step} className="flex items-center gap-6 py-6">
                <span className="font-mono text-xs text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
                <span className="text-lg">{step}</span>
                <Check className="ml-auto h-4 w-4 text-muted-foreground" />
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="demo" className="bg-foreground py-20 text-background lg:py-24">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-8 px-6 sm:flex-row sm:items-center sm:justify-between lg:px-12">
          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-background/50">See it in context</p>
            <h2 className="max-w-2xl font-display text-4xl tracking-tight sm:text-5xl">Let’s walk through your {product.shortName.toLowerCase()} workflow.</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-background/60">Request a live product walkthrough and tell us what your team needs from a system.</p>
          </div>
          <a href={demoHref} target="_blank" rel="noreferrer" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-background px-6 text-sm text-foreground">
            Request a live demo <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
