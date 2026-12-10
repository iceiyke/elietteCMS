import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Car,
  Briefcase,
  Sun,
  Globe,
  ShieldCheck,
  Award,
  Compass,
  CheckCircle2,
} from "lucide-react";
import {
  getActiveDivisions,
  getPublishedBlogPosts,
  getPublishedProjects,
  getSiteSettingsMap,
} from "@/lib/queries";
import { PlaceholderNotice } from "@/components/ui/PlaceholderBadge";
import { HiggsfieldScrollHero } from "@/components/home/HiggsfieldScrollHero";
import { optimizeImageUrl } from "@/lib/image-utils";
import { FormattedText } from "@/components/ui/FormattedText";
import { cmsText, cmsVisible } from "@/lib/cms-schema";

export const dynamic = "force-dynamic";

const divisionIconMap: Record<string, React.ReactNode> = {
  automobile: <Car className="h-6 w-6 text-gold-400" />,
  consultancy: <Briefcase className="h-6 w-6 text-gold-400" />,
  "solar-energy": <Sun className="h-6 w-6 text-gold-400" />,
  "import-export": <Globe className="h-6 w-6 text-gold-400" />,
};

export default async function HomePage() {
  const [divisions, latestPosts, featuredProjects, settings] =
    await Promise.all([
      getActiveDivisions(),
      getPublishedBlogPosts({ limit: 3 }),
      getPublishedProjects(),
      getSiteSettingsMap(),
    ]);

  const scrollHeroVisible = cmsVisible(settings, "home.scroll_hero_visible");
  const ethosVisible = cmsVisible(settings, "home.ethos_visible");
  const projectsVisible = cmsVisible(settings, "home.projects_visible");
  const blogVisible = cmsVisible(settings, "home.blog_visible");

  const ethosCards = [
    {
      icon: Award,
      title: cmsText(settings, "home.ethos1_title"),
      body: cmsText(settings, "home.ethos1_body"),
    },
    {
      icon: Compass,
      title: cmsText(settings, "home.ethos2_title"),
      body: cmsText(settings, "home.ethos2_body"),
    },
    {
      icon: ShieldCheck,
      title: cmsText(settings, "home.ethos3_title"),
      body: cmsText(settings, "home.ethos3_body"),
    },
  ].filter((c) => c.title || c.body);

  const heroBadge = cmsText(settings, "home.hero_badge");
  const heroTitle = cmsText(settings, "home.hero_title");
  const heroTitleGold = cmsText(settings, "home.hero_title_gold");
  const heroSubtitle = cmsText(settings, "home.hero_subtitle");
  const heroCta1 =
    cmsText(settings, "home.hero_cta1") || "Explore Business Divisions";
  const heroCta2 =
    cmsText(settings, "home.hero_cta2") || "Initiate a Business Mandate";
  const panelEyebrow = cmsText(settings, "home.hero_panel_eyebrow");
  const panelTitle = cmsText(settings, "home.hero_panel_title");

  return (
    <div>
      {/* Scroll-Scrubbed Mist Hero */}
      {scrollHeroVisible && (
        <HiggsfieldScrollHero
          copy={{
            kicker: cmsText(settings, "home.scroll_kicker"),
            b1Title: cmsText(settings, "home.scroll_b1_title"),
            b1Sub: cmsText(settings, "home.scroll_b1_sub"),
            b2Title: cmsText(settings, "home.scroll_b2_title"),
            b2Sub: cmsText(settings, "home.scroll_b2_sub"),
            b3Title: cmsText(settings, "home.scroll_b3_title"),
            b3Sub: cmsText(settings, "home.scroll_b3_sub"),
            mobileSub: cmsText(settings, "home.scroll_mobile_sub"),
            cta1: cmsText(settings, "home.scroll_cta1"),
            cta2: cmsText(settings, "home.scroll_cta2"),
          }}
        />
      )}

      {/* Deep Navy Executive Hero */}
      <section
        id="corporate-hero"
        className="relative overflow-hidden bg-navy-architectural text-white py-20 sm:py-28 lg:py-32 border-b border-gold-500/30"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-7">
              {heroBadge && (
                <div className="inline-flex items-center gap-2.5 rounded-sm border border-gold-500/40 bg-navy-900/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  <span>{heroBadge}</span>
                </div>
              )}

              {(heroTitle || heroTitleGold) && (
                <h1 className="font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
                  {heroTitle}{" "}
                  {heroTitleGold && (
                    <span className="gold-gradient-text">{heroTitleGold}</span>
                  )}
                </h1>
              )}

              {heroSubtitle && (
                <div className="max-w-2xl text-base sm:text-lg leading-relaxed text-ivory-100/85">
                  <FormattedText
                    content={heroSubtitle}
                    mode="blocks"
                    tone="inverse"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  href="/divisions"
                  className="inline-flex items-center gap-2.5 rounded-sm bg-gold-500 px-7 py-4 text-sm font-semibold text-navy-950 shadow-md hover:bg-gold-400 transition-colors"
                >
                  <span>{heroCta1}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2.5 rounded-sm border border-gold-500/45 bg-navy-900/60 px-7 py-4 text-sm font-semibold text-white hover:bg-navy-800 transition-colors"
                >
                  <span>{heroCta2}</span>
                  <ArrowUpRight className="h-4 w-4 text-gold-400" />
                </Link>
              </div>
            </div>

            {/* Right Architectural Summary Panel */}
            <div className="lg:col-span-5">
              <div className="rounded-sm border border-gold-500/35 bg-navy-900/90 p-7 shadow-2xl backdrop-blur-sm">
                {panelEyebrow && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {panelEyebrow}
                  </p>
                )}
                {panelTitle && (
                  <h2 className="mt-2 font-serif text-2xl font-bold text-white">
                    {panelTitle}
                  </h2>
                )}
                <div className="mt-6 space-y-3.5">
                  {divisions.map((div) => (
                    <Link
                      key={div.id}
                      href={`/divisions/${div.slug}`}
                      className="group flex items-start justify-between gap-4 rounded-sm border border-white/10 bg-navy-950/75 p-4 hover:border-gold-500/60 transition-colors"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-navy-900 border border-gold-500/25">
                          {divisionIconMap[div.slug] || (
                            <Globe className="h-5 w-5 text-gold-400" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-sans text-sm font-semibold text-white group-hover:text-gold-300 transition-colors">
                            {div.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-ivory-100/70 line-clamp-1">
                            {div.tagline}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-gold-400 opacity-75 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Corporate Ethos Band */}
      {ethosVisible && (
        <section className="bg-ivory-50 py-16 lg:py-24 border-b border-ivory-200">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              {cmsText(settings, "home.ethos_eyebrow") && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {cmsText(settings, "home.ethos_eyebrow")}
                </p>
              )}
              {cmsText(settings, "home.ethos_title") && (
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  <FormattedText
                    content={cmsText(settings, "home.ethos_title")}
                    mode="inline"
                  />
                </h2>
              )}
              {cmsText(settings, "home.ethos_subtitle") && (
                <div className="mt-4 text-base leading-relaxed text-slate-700">
                  <FormattedText
                    content={cmsText(settings, "home.ethos_subtitle")}
                    mode="blocks"
                  />
                </div>
              )}
            </div>

            {ethosCards.length > 0 && (
              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
                {ethosCards.map((card, idx) => {
                  const Icon = card.icon;
                  return (
                    <div
                      key={idx}
                      className="rounded-sm border border-navy-900/12 bg-white p-8 shadow-sm"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-navy-950 text-gold-400">
                        <Icon className="h-6 w-6" />
                      </div>
                      {card.title && (
                        <h3 className="mt-5 font-serif text-2xl font-bold text-navy-950">
                          {card.title}
                        </h3>
                      )}
                      {card.body && (
                        <div className="mt-3 text-sm leading-relaxed text-slate-600">
                          <FormattedText content={card.body} mode="blocks" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Detailed Business Divisions Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              {cmsText(settings, "home.sectors_eyebrow") && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  {cmsText(settings, "home.sectors_eyebrow")}
                </p>
              )}
              {cmsText(settings, "home.sectors_title") && (
                <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                  <FormattedText
                    content={cmsText(settings, "home.sectors_title")}
                    mode="inline"
                  />
                </h2>
              )}
            </div>
            <Link
              href="/divisions"
              className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-gold-600"
            >
              <span>
                {cmsText(settings, "home.sectors_link") ||
                  "View Comparative Division Overview"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {divisions.map((div) => {
              let services: { title: string }[] = [];
              try {
                services = JSON.parse(div.servicesJson);
              } catch {
                services = [];
              }

              return (
                <article
                  key={div.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-navy-900/15 bg-white shadow-sm hover:border-gold-500 transition-all"
                >
                  <div className="relative h-56 overflow-hidden bg-navy-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(div.heroImage, 760, 74)}
                      alt={div.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" />
                    <div className="absolute bottom-4 left-6 right-6">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
                        Operating Division
                      </span>
                      <h3 className="font-serif text-2xl font-bold text-white">
                        {div.name}
                      </h3>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <p className="text-sm leading-relaxed text-slate-700">
                        <FormattedText content={div.summary} mode="inline" />
                      </p>
                      <ul className="mt-5 space-y-2 border-t border-ivory-200 pt-4">
                        {services.slice(0, 3).map((s, idx) => (
                          <li
                            key={idx}
                            className="flex items-center gap-2.5 text-xs font-medium text-navy-900"
                          >
                            <CheckCircle2 className="h-4 w-4 text-gold-600 shrink-0" />
                            <span>{s.title}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex items-center justify-between border-t border-ivory-100 pt-4">
                      <Link
                        href={`/divisions/${div.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-950 group-hover:text-gold-700"
                      >
                        <span>Explore Division</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/divisions/${div.slug}#division-enquiry`}
                        className="text-xs font-semibold uppercase tracking-wider text-gold-700 hover:text-navy-950"
                      >
                        Request Quote →
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects & Case Studies Preview */}
      {projectsVisible && (
        <section className="py-16 lg:py-24 bg-navy-950 text-white border-y border-gold-500/30">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                {cmsText(settings, "home.projects_eyebrow") && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">
                    {cmsText(settings, "home.projects_eyebrow")}
                  </p>
                )}
                {cmsText(settings, "home.projects_title") && (
                  <h2 className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
                    {cmsText(settings, "home.projects_title")}
                  </h2>
                )}
                {cmsText(settings, "home.projects_subtitle") && (
                  <div className="mt-3 text-sm text-ivory-100/75 leading-relaxed">
                    <FormattedText
                      content={cmsText(settings, "home.projects_subtitle")}
                      mode="blocks"
                      tone="inverse"
                    />
                  </div>
                )}
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-sm border border-gold-500/40 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold-300 hover:bg-white/5"
              >
                <span>
                  {cmsText(settings, "home.projects_cta") ||
                    "View Portfolio Hub"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {featuredProjects.slice(0, 4).map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.slug}`}
                  className="group flex flex-col justify-between rounded-sm border border-white/15 bg-navy-900/70 p-6 hover:border-gold-500 transition-colors"
                >
                  <div>
                    {proj.isPlaceholder && (
                      <PlaceholderNotice
                        label="Template"
                        variant="dark"
                        className="mb-3"
                      />
                    )}
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-gold-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ivory-100/75 line-clamp-3">
                      <FormattedText
                        content={proj.summary}
                        mode="inline"
                        tone="inverse"
                      />
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-400">
                    <span>Inspect Framework</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Latest Insights & Thought Leadership */}
      {blogVisible && (
        <section className="py-20 lg:py-24 bg-ivory-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                {cmsText(settings, "home.blog_eyebrow") && (
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                    {cmsText(settings, "home.blog_eyebrow")}
                  </p>
                )}
                {cmsText(settings, "home.blog_title") && (
                  <h2 className="mt-2 font-serif text-3xl font-bold text-navy-950 sm:text-4xl">
                    {cmsText(settings, "home.blog_title")}
                  </h2>
                )}
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-950 hover:text-gold-700"
              >
                <span>
                  {cmsText(settings, "home.blog_link") ||
                    "Browse All Insights"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
              {latestPosts.map(({ post, category }) => (
                <article
                  key={post.id}
                  className="group flex flex-col overflow-hidden rounded-sm border border-navy-900/12 bg-white shadow-sm"
                >
                  <div className="h-48 overflow-hidden bg-navy-950">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={optimizeImageUrl(post.coverImageUrl, 680, 74)}
                      alt={post.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-gold-700 font-semibold">
                        <span>{category?.name || "Corporate Insight"}</span>
                        <span>•</span>
                        <span>{post.readingTimeMins} min read</span>
                      </div>
                      <h3 className="mt-2 font-serif text-xl font-bold text-navy-950 group-hover:text-gold-700 transition-colors">
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p className="mt-2 text-sm text-slate-600 line-clamp-3">
                        <FormattedText content={post.excerpt} mode="inline" />
                      </p>
                    </div>

                    <div className="mt-5 border-t border-ivory-100 pt-4 flex items-center justify-between text-xs text-slate-500">
                      <span>{post.authorDisplayName}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="font-semibold text-navy-950 hover:text-gold-700"
                      >
                        Read Article →
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
