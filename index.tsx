import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Building2, Home, Trees, ShieldCheck, Handshake, FileCheck2, MapPinned, ArrowRight, Search } from "lucide-react";
import { useState } from "react";
import { heroImage, properties, localities, propertyTypes } from "../lib/properties";
import { PropertyCard } from "../components/property-card";
import { EnquiryForm } from "../components/enquiry-form";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PropLynk — Discover the Right Property in Bengaluru" },
      { name: "description", content: "Explore apartments, villas and residential plots across Bengaluru with PropLynk." },
      { property: "og:title", content: "PropLynk — Discover the Right Property in Bengaluru" },
      { property: "og:description", content: "Explore apartments, villas and residential plots across Bengaluru." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sel = "w-full rounded-xl border border-input bg-background px-4 py-4 text-base text-foreground normal-case tracking-normal focus:outline-hidden focus:ring-2 focus:ring-ring";

function Index() {
  const navigate = useNavigate();
  const [type, setType] = useState("");
  const [locality, setLocality] = useState("");
  const featured = properties.filter((p) => p.featured);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img src={heroImage} alt="Modern villa at golden hour" fetchPriority="high" className="absolute inset-0 -z-10 h-full w-full scale-105 object-cover" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-foreground/85 via-foreground/55 to-foreground/10" />
        <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-foreground/60 to-transparent" />
        <div className="mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-center px-5 pb-40 pt-20 sm:px-6 md:min-h-[86vh] md:pb-48">
          <p className="eyebrow flex items-center gap-3"><span className="h-px w-10 bg-gold" />Bengaluru real estate</p>
          <h1 className="mt-6 max-w-3xl text-[2.6rem] font-light leading-[1.05] text-primary-foreground sm:text-6xl md:text-7xl">
            Discover the Right Property for <em className="font-normal text-gold">Your Future</em>
          </h1>
          <p className="mt-6 max-w-xl text-base text-primary-foreground/85 md:text-lg">
            Thoughtfully selected homes, apartments and land across the city's most promising neighbourhoods.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/properties" className="btn-gold">Explore properties <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" className="btn-ghost-light">Talk to an advisor</Link>
          </div>
          <dl className="mt-12 hidden gap-10 text-primary-foreground sm:flex">
            {[["6", "Demo listings"], ["6", "Neighbourhoods"], ["3", "Property types"]].map(([n, l]) => (
              <div key={l}><dt className="font-display text-3xl">{n}</dt><dd className="mt-1 text-xs uppercase tracking-widest text-primary-foreground/70">{l}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-28 max-w-6xl px-4 sm:px-6">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            navigate({ to: "/properties", search: { ...(type && { type }), ...(locality && { locality }) } });
          }}
          className="rounded-3xl border bg-card p-5 shadow-2xl md:p-7"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-display text-xl md:text-2xl">Find your property</p>
            <span className="hidden text-xs text-muted-foreground sm:inline">{properties.length} sample listings</span>
          </div>
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
            <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Property type
              <select value={type} onChange={(e) => setType(e.target.value)} className={`${sel} mt-1.5`}>
                <option value="">All types</option>
                {propertyTypes.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Locality
              <select value={locality} onChange={(e) => setLocality(e.target.value)} className={`${sel} mt-1.5`}>
                <option value="">All of Bengaluru</option>
                {localities.map((l) => <option key={l}>{l}</option>)}
              </select>
            </label>
            <button type="submit" className="btn-primary self-end px-10 py-4 text-base">
              <Search className="h-5 w-5" /> Search
            </button>
          </div>
        </form>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Handpicked</p>
            <h2 className="mt-3 text-3xl md:text-5xl">Featured properties</h2>
            <p className="mt-2 text-sm text-muted-foreground">Sample listings for demonstration only.</p>
          </div>
          <Link to="/properties" className="hidden btn-primary sm:inline-flex">View all <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {featured.map((p) => <PropertyCard key={p.id} p={p} />)}
        </div>
        <Link to="/properties" className="btn-primary mt-10 w-full sm:hidden">View all properties <ArrowRight className="h-4 w-4" /></Link>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="eyebrow">Categories</p>
          <h2 className="mt-3 text-3xl md:text-5xl">Browse by category</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: "Apartment", icon: Building2, d: "Gated towers and boutique residences near tech hubs and metro lines." },
              { t: "Villa", icon: Home, d: "Independent villas and row homes with private gardens and terraces." },
              { t: "Plot", icon: Trees, d: "Approved residential plots in fast-growing corridors for building or investing." },
            ].map(({ t, icon: Icon, d }) => (
              <Link key={t} to="/properties" search={{ type: t }} className="group rounded-2xl border bg-card p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <Icon className="h-8 w-8 text-gold" />
                <h3 className="mt-5 text-xl">{t === "Plot" ? "Land & plots" : `${t}s`}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
                <p className="mt-5 flex items-center gap-1 text-sm font-medium text-primary">
                  {properties.filter((p) => p.type === t).length} listings <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28">
        <p className="eyebrow">Our promise</p>
        <h2 className="mt-3 max-w-xl text-3xl md:text-5xl">Why choose PropLynk</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: ShieldCheck, t: "Verified listings", d: "Every property is checked for approvals and clear title before we list it." },
            { icon: MapPinned, t: "Local expertise", d: "Advisors who know Bengaluru's neighbourhoods, roads and growth corridors." },
            { icon: FileCheck2, t: "Paperwork handled", d: "Guidance on documentation, loans and registration from start to finish." },
            { icon: Handshake, t: "Honest advice", d: "Transparent pricing and no pressure — just the right fit for you." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t}>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent"><Icon className="h-5 w-5 text-accent-foreground" /></div>
              <h3 className="mt-4 text-lg">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-primary py-20 md:py-28 text-primary-foreground">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-5xl">Let's find your next property together</h2>
            <p className="mt-4 max-w-md text-primary-foreground/80">
              Tell us what you're looking for and an PropLynk advisor will reach out with options that match your budget and lifestyle.
            </p>
            <p className="mt-8 text-sm text-primary-foreground/80">Call +91 80 0000 0000 · hello@proplynk.example</p>
          </div>
          <div className="text-foreground"><EnquiryForm /></div>
        </div>
      </section>
    </>
  );
}
