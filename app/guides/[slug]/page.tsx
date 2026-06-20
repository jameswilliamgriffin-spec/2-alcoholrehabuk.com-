import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3, Phone } from "lucide-react";
import { getGuide, guides } from "@/lib/guides";

const phoneNumber = "0330 043 1715";
const phoneHref = "tel:+443300431715";
const contactUrl = "https://thewellbourneclinic.co.uk/contact/";

const supportingImages: Record<string, { src: string; alt: string }> = {
  "what-happens-in-alcohol-rehab": {
    src: "/editorial/outpatient-therapy.jpg",
    alt: "A warm and private therapy room prepared for an alcohol rehab session",
  },
  "cost-of-alcohol-rehab-uk": {
    src: "/editorial/nature-horizon.jpg",
    alt: "A wide natural horizon representing time to compare treatment choices",
  },
  "nhs-vs-private-alcohol-rehab": {
    src: "/editorial/nhs-support.jpg",
    alt: "A healthcare professional listening carefully during a consultation",
  },
  "residential-alcohol-rehab": {
    src: "/editorial/private-rehab.jpg",
    alt: "Two people talking while walking through peaceful woodland",
  },
  "how-long-does-alcohol-rehab-last": {
    src: "/editorial/path-forward.jpg",
    alt: "A country path continuing through fields in evening light",
  },
  "can-you-work-during-alcohol-rehab": {
    src: "/editorial/book-and-tea.jpg",
    alt: "A notebook and warm drink used to plan practical treatment arrangements",
  },
  "signs-you-may-need-alcohol-rehab": {
    src: "/editorial/quiet-reflection.jpg",
    alt: "A woman reflecting quietly beside a window at home",
  },
  "family-support-during-alcohol-recovery": {
    src: "/editorial/family-beach.jpg",
    alt: "A family walking together beside the sea at sunset",
  },
  "aftercare-and-relapse-prevention": {
    src: "/editorial/coastal-walk.jpg",
    alt: "A person following a coastal path as recovery continues after treatment",
  },
};

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    return {};
  }

  return {
    title: guide.seoTitle,
    description: guide.description,
    alternates: {
      canonical: `/guides/${guide.slug}`,
    },
    openGraph: {
      title: guide.seoTitle,
      description: guide.description,
      type: "article",
      url: `https://alcoholrehabuk.com/guides/${guide.slug}`,
      images: [{ url: guide.image, alt: guide.alt }],
      publishedTime: "2026-06-20T00:00:00.000Z",
      modifiedTime: "2026-06-20T00:00:00.000Z",
    },
    twitter: {
      card: "summary_large_image",
      title: guide.seoTitle,
      description: guide.description,
      images: [guide.image],
    },
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  const supportingImage = supportingImages[guide.slug];
  const currentIndex = guides.findIndex((item) => item.slug === guide.slug);
  const relatedGuides = [1, 2, 3].map(
    (offset) => guides[(currentIndex + offset) % guides.length],
  );

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    image: `https://alcoholrehabuk.com${guide.image}`,
    datePublished: "2026-06-20",
    dateModified: "2026-06-20",
    author: {
      "@type": "Organization",
      name: "Alcohol Rehab UK",
    },
    publisher: {
      "@type": "Organization",
      name: "Alcohol Rehab UK",
      url: "https://alcoholrehabuk.com",
    },
    mainEntityOfPage: `https://alcoholrehabuk.com/guides/${guide.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="bg-cream text-graphite">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <header className="border-b border-graphite/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between gap-6 px-5 py-5 lg:px-10">
          <Link href="/" aria-label="Alcohol Rehab UK home">
            <Image
              src="/mainlogo.png"
              alt="Wellbourne"
              width={220}
              height={82}
              priority
              className="h-auto w-[190px] sm:w-[220px]"
            />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/#guides"
              className="hidden items-center gap-2 text-sm font-bold sm:inline-flex"
            >
              <ArrowLeft className="h-4 w-4" />
              All guides
            </Link>
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-ink"
            >
              <Phone className="h-4 w-4" />
              <span className="hidden sm:inline">{phoneNumber}</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </div>
      </header>

      <article>
        <section className="relative overflow-hidden bg-graphite text-white">
          <div className="absolute inset-0">
            <Image
              src={guide.image}
              alt={guide.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/82 to-graphite/35" />
          </div>
          <div className="relative mx-auto max-w-[88rem] px-5 py-20 md:py-28 lg:px-10 lg:py-36">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-sm text-white/65"
            >
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/#guides" className="transition hover:text-white">
                Guides
              </Link>
              <span>/</span>
              <span className="text-white">{guide.title}</span>
            </nav>
            <div className="mt-14 max-w-5xl">
              <p className="editorial-kicker text-brand">{guide.category}</p>
              <h1 className="mt-6 max-w-4xl font-editorial text-[clamp(3.5rem,7vw,7.3rem)] leading-[0.9] tracking-[-0.055em]">
                {guide.title}
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-8 text-white/75 md:text-xl">
                {guide.description}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-5 text-sm font-semibold text-white/70">
                <span className="inline-flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-brand" />
                  {guide.readingTime}
                </span>
                <span>Reviewed 20 June 2026</span>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[82rem] gap-14 px-5 py-20 lg:grid-cols-[minmax(0,1fr)_290px] lg:px-10 lg:py-28">
          <div className="min-w-0">
            <p className="max-w-3xl font-editorial text-2xl leading-[1.35] text-graphite md:text-3xl">
              {guide.intro}
            </p>

            <aside className="mt-12 rounded-[2rem] border border-graphite/8 bg-sage/55 p-7 md:p-9">
              <p className="editorial-kicker text-brand-2">At a glance</p>
              <ul className="mt-6 grid gap-4">
                {guide.keyPoints.map((point) => (
                  <li key={point} className="flex gap-3 leading-7 text-muted">
                    <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-graphite text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </aside>

            <div className="article-body mt-16">
              {guide.sections.map((section, index) => (
                <section
                  key={section.heading}
                  id={`section-${index + 1}`}
                  className="scroll-mt-28 border-t border-graphite/10 py-12 first:border-t-0 first:pt-0"
                >
                  <p className="font-editorial text-xl text-brand-2">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-3 max-w-3xl font-editorial text-[clamp(2.35rem,4vw,4rem)] leading-[1] tracking-[-0.04em]">
                    {section.heading}
                  </h2>
                  <div className="mt-7 max-w-3xl space-y-5 text-lg leading-8 text-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                  {section.bullets ? (
                    <ul className="mt-8 grid max-w-3xl gap-3 rounded-[1.75rem] bg-porcelain p-6 md:p-8">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex gap-3 leading-7">
                          <Check className="mt-1 h-5 w-5 shrink-0 text-brand-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  {index === 1 ? (
                    <figure className="mt-12">
                      <div className="relative aspect-[16/9] overflow-hidden rounded-[2.25rem] shadow-editorial">
                        <Image
                          src={supportingImage.src}
                          alt={supportingImage.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 65vw"
                          className="object-cover"
                        />
                      </div>
                      <figcaption className="mt-4 text-sm leading-6 text-muted">
                        Treatment decisions should reflect the person’s health,
                        circumstances and support needs.
                      </figcaption>
                    </figure>
                  ) : null}
                </section>
              ))}
            </div>

            <section className="mt-8 border-t border-graphite/10 pt-14">
              <p className="editorial-kicker text-brand-2">Common questions</p>
              <h2 className="mt-5 font-editorial text-4xl tracking-[-0.035em] md:text-5xl">
                Questions about {guide.title.toLowerCase()}
              </h2>
              <div className="mt-9 divide-y divide-graphite/10 border-y border-graphite/10">
                {guide.faq.map((item) => (
                  <div key={item.question} className="py-7">
                    <h3 className="font-editorial text-2xl">{item.question}</h3>
                    <p className="mt-3 max-w-3xl leading-7 text-muted">
                      {item.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <aside className="mt-14 overflow-hidden rounded-[2.5rem] bg-graphite p-8 text-white md:p-12">
              <p className="editorial-kicker text-brand">
                Discuss your treatment options
              </p>
              <h2 className="mt-5 max-w-2xl font-editorial text-4xl leading-tight md:text-5xl">
                A confidential conversation can help make the next step clearer.
              </h2>
              <p className="mt-5 max-w-2xl leading-7 text-white/70">
                Ask questions, compare suitable routes and take time to
                understand what a programme includes before making a decision.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={phoneHref}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-brand px-7 font-bold text-brand-ink transition hover:bg-white"
                >
                  <Phone className="h-5 w-5" />
                  Call {phoneNumber}
                </a>
                <a
                  href={contactUrl}
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-7 font-bold transition hover:bg-white hover:text-graphite"
                >
                  Send a private enquiry
                  <ArrowRight className="h-5 w-5" />
                </a>
              </div>
            </aside>
          </div>

          <aside className="hidden lg:block">
            <div className="sticky top-8 rounded-[1.75rem] border border-graphite/8 bg-white p-6 shadow-card">
              <p className="editorial-kicker text-brand-2">In this guide</p>
              <ol className="mt-5 space-y-4">
                {guide.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a
                      href={`#section-${index + 1}`}
                      className="group flex gap-3 text-sm leading-6 text-muted transition hover:text-graphite"
                    >
                      <span className="text-brand-2">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </aside>
        </div>
      </article>

      <section className="border-t border-graphite/8 bg-porcelain py-20">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="editorial-kicker text-brand-2">Continue reading</p>
              <h2 className="mt-4 font-editorial text-4xl tracking-[-0.04em] md:text-5xl">
                Related alcohol rehab guides
              </h2>
            </div>
            <Link
              href="/#guides"
              className="hidden items-center gap-2 font-bold md:inline-flex"
            >
              View all nine
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {relatedGuides.map((related) => (
              <Link
                key={related.slug}
                href={`/guides/${related.slug}`}
                className="group overflow-hidden rounded-[2rem] bg-white shadow-card transition duration-300 hover:-translate-y-1"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={related.image}
                    alt={related.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-2">
                    {related.category}
                  </p>
                  <h3 className="mt-3 font-editorial text-2xl leading-tight">
                    {related.title}
                  </h3>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold">
                    Read guide
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-cream py-8">
        <div className="mx-auto flex max-w-[88rem] flex-col gap-3 px-5 text-xs text-muted md:flex-row md:items-center md:justify-between lg:px-10">
          <p>© {new Date().getFullYear()} Alcohol Rehab UK.</p>
          <p>
            General educational information—not emergency or personal medical
            advice.
          </p>
        </div>
      </footer>
    </main>
  );
}
