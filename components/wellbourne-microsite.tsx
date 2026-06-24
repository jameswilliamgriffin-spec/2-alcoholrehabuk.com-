"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  HeartHandshake,
  Landmark,
  LockKeyhole,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  PoundSterling,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  WalletCards,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { guides } from "@/lib/guides";

const phoneNumber = "0330 043 1715";
const phoneHref = "tel:+443300431715";
const contactUrl = "https://thewellbourneclinic.co.uk/contact/";
const mainSiteUrl = "https://thewellbourneclinic.co.uk/";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const rehabTypes = [
  {
    title: "Residential alcohol rehab",
    label: "Immersive support",
    text: "Stay at a specialist alcohol rehab centre with a structured daily programme, therapeutic support and time away from familiar pressures or triggers.",
    icon: BedDouble,
    image: "/editorial/residential-routine.jpg",
    alt: "A man taking part in a calm wellbeing session during residential recovery",
    href: "#process",
  },
  {
    title: "Outpatient treatment",
    label: "Flexible care",
    text: "Attend planned therapy and recovery sessions while living at home. This can suit people with a stable home environment and lower support needs.",
    icon: CalendarDays,
    image: "/editorial/outpatient-therapy.jpg",
    alt: "Comfortable chairs arranged for a private outpatient therapy session",
    href: "#process",
  },
  {
    title: "NHS support",
    label: "Publicly funded",
    text: "Local NHS and council-funded alcohol services may provide assessment, counselling, medication, peer support and referrals to more intensive treatment.",
    icon: Landmark,
    image: "/editorial/nhs-support.jpg",
    alt: "A healthcare professional listening during a supportive consultation",
    href: "#compare",
  },
  {
    title: "Private alcohol rehab",
    label: "More choice and faster access",
    text: "Private alcohol rehab can offer prompt assessment, residential or outpatient care and greater choice over the centre, programme and admission date.",
    icon: LockKeyhole,
    image: "/editorial/private-rehab.jpg",
    alt: "Two people having a confidential therapeutic conversation while walking in woodland",
    href: "#compare",
  },
];

const reasons = [
  {
    number: "01",
    title: "Alcohol is taking up more space",
    text: "Drinking may be affecting physical health, sleep, mood or the ability to choose when and how much you drink.",
  },
  {
    number: "02",
    title: "Life looks manageable—but feels harder",
    text: "Some people continue working or caring for others while alcohol quietly affects relationships, responsibilities, finances or emotional wellbeing.",
  },
  {
    number: "03",
    title: "Change has been difficult to sustain",
    text: "Repeated attempts to cut down or stop are common. Alcohol rehabilitation offers structure, professional input and support for the reasons behind drinking.",
  },
];

const process = [
  {
    title: "Assessment",
    text: "A confidential assessment considers your physical and mental health, alcohol use, home life, previous treatment and what level of care may be appropriate.",
  },
  {
    title: "Detox",
    text: "If you are physically dependent, a medically supported detox may be recommended before or alongside rehabilitation. Not everyone entering rehab needs detox.",
  },
  {
    title: "Therapy",
    text: "Individual and group therapy can explore drinking patterns, triggers, relationships, trauma and mental health while building practical coping strategies.",
  },
  {
    title: "Recovery planning",
    text: "Treatment turns insight into a practical plan for routines, difficult situations, relationships, work and the support you may need after leaving.",
  },
  {
    title: "Aftercare",
    text: "Aftercare support may include therapy, recovery meetings, peer connection, family guidance and relapse-prevention planning. Ask each centre what is included.",
  },
];

const choiceFactors = [
  { title: "Location", text: "Would local access help, or would distance from familiar triggers be useful?", icon: MapPin },
  { title: "Cost", text: "Ask what the quoted fee includes and whether aftercare costs extra.", icon: WalletCards },
  { title: "Treatment style", text: "Look for a clear rationale for the therapies and recovery model used.", icon: Stethoscope },
  { title: "Length of stay", text: "Choose according to clinical need—not a promise of a quick result.", icon: Clock3 },
  { title: "Family involvement", text: "Ask whether loved ones can receive education, guidance or therapy.", icon: Users },
];

const recoveryArticles = [
  {
    title: "Life After Rehab",
    category: "Recovery & aftercare",
    summary: "A practical look at returning to everyday life, rebuilding structure and staying connected when residential treatment ends.",
    href: "https://thewellbourneclinic.co.uk/life-after-rehab-support-aftercare/",
    image: "/editorial/coastal-walk.jpg",
    alt: "A person walking along a quiet coastal path after treatment",
    featured: true,
  },
  {
    title: "The Importance of Aftercare",
    category: "Recovery & aftercare",
    summary: "Why continuing therapy, peer connection and relapse-prevention planning matter once a formal programme is complete.",
    href: "https://thewellbourneclinic.co.uk/the-importance-of-aftercare-in-rehab-building-a-lasting-recovery/",
    image: "/editorial/quiet-reflection.jpg",
    alt: "A woman taking a quiet moment to reflect at home",
  },
  {
    title: "Healthy Habits for a Sober Lifestyle",
    category: "Recovery & aftercare",
    summary: "How sleep, movement, nutrition, routine, supportive relationships and meaningful activities can strengthen life in recovery.",
    href: "https://thewellbourneclinic.co.uk/healthy-habits-for-a-sober-lifestyle/",
    image: "/editorial/healthy-breakfast.jpg",
    alt: "A nourishing breakfast prepared as part of a healthy daily routine",
  },
  {
    title: "Supporting Sobriety: A Guide for Families",
    category: "Family support",
    summary: "Supportive communication, realistic expectations and healthy boundaries for families navigating recovery alongside a loved one.",
    href: "https://thewellbourneclinic.co.uk/supporting-sobriety-a-guide-for-families-in-addiction-recovery/",
    image: "/editorial/family-beach.jpg",
    alt: "A family walking together along a beach at sunset",
  },
  {
    title: "Family Involvement in Rehab",
    category: "Family support",
    summary: "An introduction to family education and therapeutic involvement, including how trust and communication may begin to be rebuilt.",
    href: "https://thewellbourneclinic.co.uk/family-involvement-in-rehab-at-the-wellbourne-clinic/",
    image: "/editorial/family-kitchen.jpg",
    alt: "A father and son reconnecting while spending time in the kitchen",
  },
  {
    title: "The 12 Steps of Recovery Explained",
    category: "Recovery programmes",
    summary: "A balanced overview of the 12-step framework, its focus on reflection and connection, and why it is one option rather than the only route.",
    href: "https://thewellbourneclinic.co.uk/the-12-steps-of-recovery-explained/",
    image: "/editorial/path-forward.jpg",
    alt: "A country path leading through open fields in warm evening light",
  },
  {
    title: "The Power of Peer Support",
    category: "Recovery programmes",
    summary: "How shared experience can reduce isolation, create accountability and offer practical encouragement during ongoing recovery.",
    href: "https://thewellbourneclinic.co.uk/the-power-of-peer-support-connecting-with-others-in-recovery/",
    image: "/editorial/peer-support.jpg",
    alt: "Two friends talking attentively over coffee in a quiet café",
  },
  {
    title: "Individual Addiction Recovery",
    category: "Recovery programmes",
    summary: "Why effective rehabilitation should respond to the individual rather than expecting every person to follow an identical treatment pathway.",
    href: "https://thewellbourneclinic.co.uk/the-wellbourne-clinic-individual-addiction-recovery/",
    image: "/editorial/individual-support.jpg",
    alt: "Two women having a private and supportive conversation over tea",
  },
  {
    title: "What Functioning Addiction Looks Like",
    category: "Understanding addiction",
    summary: "Why employment, family life or outward stability do not rule out harmful alcohol use—and which quieter signs may be overlooked.",
    href: "https://thewellbourneclinic.co.uk/what-functioning-addiction-looks-like/",
    image: "/editorial/daily-routine.jpg",
    alt: "A man caring for houseplants during an ordinary day at home",
    featured: true,
  },
  {
    title: "Addiction Stigma",
    category: "Understanding addiction",
    summary: "How shame, labels and fear of judgement can delay help, and why compassionate language makes honest conversations easier.",
    href: "https://thewellbourneclinic.co.uk/addiction-stigma-the-silent-barrier-preventing-millions-from-seeking-help/",
    image: "/editorial/human-connection.jpg",
    alt: "Two people sharing a reassuring moment of human connection",
  },
  {
    title: "Am I an Addict?",
    category: "Understanding addiction",
    summary: "Questions that can help someone reflect on control, consequences, secrecy and whether alcohol is occupying too much of daily life.",
    href: "https://thewellbourneclinic.co.uk/am-i-an-addict-recognising-the-signs-of-addiction/",
    image: "/editorial/morning-reflection.jpg",
    alt: "A person sitting quietly with a morning drink and time to reflect",
  },
  {
    title: "Understanding Dual Diagnosis",
    category: "Mental health",
    summary: "An explanation of how alcohol use and mental health difficulties can interact, and why both need careful assessment and coordinated support.",
    href: "https://thewellbourneclinic.co.uk/understanding-dual-diagnosis-treating-addiction-and-mental-health/",
    image: "/editorial/mental-health.jpg",
    alt: "A person pausing in a calm room while considering their mental wellbeing",
  },
  {
    title: "How Trauma Fuels Addiction",
    category: "Mental health",
    summary: "How alcohol can become a way of coping with distress, and why trauma-aware treatment prioritises safety, choice and understanding.",
    href: "https://thewellbourneclinic.co.uk/how-trauma-fuels-addiction/",
    image: "/editorial/dog-walk.jpg",
    alt: "A quiet walk with a dog offering space to process difficult emotions",
  },
  {
    title: "Individual and Group Therapy",
    category: "Therapy",
    summary: "How private reflection and professionally facilitated group work can complement one another during alcohol rehabilitation.",
    href: "https://thewellbourneclinic.co.uk/individual-and-group-therapy-in-rehab-how-each-supports-recovery/",
    image: "/editorial/outpatient-therapy.jpg",
    alt: "A welcoming therapy space arranged for conversation and support",
  },
];

const recoveryCategories = [
  "All guides",
  "Recovery & aftercare",
  "Family support",
  "Recovery programmes",
  "Understanding addiction",
  "Mental health",
  "Therapy",
];

const faqs = [
  {
    question: "How much does alcohol rehab cost in the UK?",
    answer:
      "The cost of alcohol rehab varies considerably. NHS and local authority services are generally free, while private alcohol rehab is self-funded and priced according to the centre, level of clinical support, room type and length of stay. Ask for a written breakdown covering assessment, therapy, accommodation, medication and aftercare before committing.",
  },
  {
    question: "How long does alcohol rehab last?",
    answer:
      "There is no single ideal duration. Residential alcohol rehab programmes often last several weeks, while some people need a longer stay or continuing outpatient support. A suitable timescale should reflect alcohol use, physical and mental health, previous treatment, home circumstances and progress—not a guaranteed result by a set date.",
  },
  {
    question: "What happens in alcohol rehab?",
    answer:
      "Alcohol rehabilitation normally begins with an assessment and, where clinically needed, supported withdrawal. The main programme focuses on individual and group therapy, understanding triggers, building coping strategies, improving wellbeing and preparing an aftercare plan. The exact timetable and therapies differ between alcohol rehab centres.",
  },
  {
    question: "Does the NHS provide alcohol rehab?",
    answer:
      "Yes. NHS and council-funded alcohol services can provide assessment, counselling, medication, recovery groups and referrals. Residential placements may be available in some circumstances, but local provision, eligibility and waiting times vary. Your GP or local alcohol service can explain what is available where you live.",
  },
  {
    question: "Can I work while attending alcohol rehab?",
    answer:
      "It depends on the treatment format and your needs. Outpatient treatment may sometimes fit around work, although appointments and recovery work still require time and energy. Residential or inpatient alcohol rehab usually means taking leave because you live at the centre and follow a full therapeutic programme.",
  },
  {
    question: "Is residential alcohol rehab worth it?",
    answer:
      "Residential rehab can be valuable when someone needs a structured environment, intensive therapeutic support or time away from triggers. It is not automatically the right option for everyone. Quality, clinical suitability, willingness to engage and the strength of aftercare are more important than accommodation or marketing claims.",
  },
  {
    question: "What happens after alcohol rehab?",
    answer:
      "Recovery continues after a programme ends. A thoughtful aftercare plan may include ongoing therapy, mutual-aid or peer-support meetings, wellbeing check-ins, family support, healthy routines and a plan for responding to cravings or warning signs. Ask what aftercare support is included and how long it lasts.",
  },
  {
    question: "Can family members be involved in rehab?",
    answer:
      "Often, yes—with the person’s consent. Some alcohol treatment centres offer family education, joint sessions or guidance on communication and boundaries. Family support can be helpful, but relatives may also need independent support for their own wellbeing.",
  },
  {
    question: "What therapies are used in alcohol rehabilitation?",
    answer:
      "Programmes may use cognitive behavioural therapy, motivational approaches, individual counselling, group therapy, relapse-prevention work, peer support and family interventions. Some include mindfulness, creative activities or wellbeing support. Providers should explain who delivers each therapy and why it is appropriate.",
  },
  {
    question: "What are the success rates of alcohol rehab?",
    answer:
      "Alcohol rehab success rates are difficult to express as one reliable percentage because programmes, definitions of success and follow-up periods differ. Recovery may include abstinence, reduced harm, improved health and renewed engagement after setbacks. Be cautious of centres promising guaranteed outcomes or unusually high success rates without explaining their evidence.",
  },
];

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial={reduceMotion ? "visible" : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionIntro({
  eyebrow,
  title,
  text,
  light = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <p className={`editorial-kicker ${light ? "text-brand" : "text-brand-2"}`}>
        {eyebrow}
      </p>
      <h2
        className={`mt-5 font-editorial text-[clamp(2.8rem,5vw,5.2rem)] leading-[0.96] tracking-[-0.045em] ${
          light ? "text-white" : "text-graphite"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-6 max-w-2xl text-lg leading-8 ${
            light ? "text-white/68" : "text-muted"
          }`}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}

export function WellbourneMicrosite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCost, setActiveCost] = useState(1);
  const [activeRecoveryCategory, setActiveRecoveryCategory] = useState("All guides");
  const reduceMotion = useReducedMotion();

  const visibleRecoveryArticles =
    activeRecoveryCategory === "All guides"
      ? recoveryArticles
      : recoveryArticles.filter(
          (article) => article.category === activeRecoveryCategory,
        );

  const costOptions = [
    {
      label: "Community",
      title: "NHS & local services",
      price: "Usually free",
      note: "Eligibility, availability and waiting times vary by area.",
    },
    {
      label: "Private",
      title: "Residential treatment",
      price: "Priced by programme",
      note: "Fees reflect length of stay, clinical needs, accommodation and aftercare.",
    },
    {
      label: "Flexible",
      title: "Outpatient support",
      price: "Session or package fees",
      note: "The total depends on frequency, practitioner and programme length.",
    },
  ];

  return (
    <main className="overflow-hidden bg-cream text-graphite">
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[88rem] items-center justify-between px-5 py-6 lg:px-10">
          <Link href="/" aria-label="Alcohol Rehab UK home" className="relative z-10">
            <Image
              src="/mainlogo.png"
              alt="Wellbourne"
              width={380}
              height={140}
              priority
              className="h-auto w-[280px] sm:w-[320px] lg:w-[352px]"
            />
          </Link>
          <nav className="hidden items-center gap-8 rounded-full border border-white/45 bg-white/76 px-7 py-4 text-sm font-semibold shadow-card backdrop-blur-xl lg:flex">
            <a className="nav-hover" href="#options">Rehab options</a>
            <a className="nav-hover" href="#compare">NHS vs private</a>
            <a className="nav-hover" href="#process">What to expect</a>
            <a className="nav-hover" href="#guides">Guides</a>
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-graphite px-5 py-3.5 text-sm font-bold text-white shadow-card transition hover:-translate-y-0.5 hover:bg-brand-ink"
            >
              <Phone className="h-4 w-4" />
              {phoneNumber}
            </a>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="relative z-10 grid h-12 w-12 place-items-center rounded-full bg-graphite text-white lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
        {menuOpen ? (
          <nav className="mx-5 rounded-[1.75rem] border border-black/5 bg-white p-6 shadow-soft lg:hidden">
            <div className="flex flex-col gap-5 font-semibold">
              <a href="#options" onClick={() => setMenuOpen(false)}>Rehab options</a>
              <a href="#compare" onClick={() => setMenuOpen(false)}>NHS vs private</a>
              <a href="#process" onClick={() => setMenuOpen(false)}>What to expect</a>
              <a href="#guides" onClick={() => setMenuOpen(false)}>Guides</a>
              <a href={phoneHref} className="text-brand-2">{phoneNumber}</a>
            </div>
          </nav>
        ) : null}
      </header>

      <section className="relative overflow-hidden bg-porcelain pb-10 pt-32 lg:pb-14 lg:pt-0">
        <div className="hero-editorial-glow" aria-hidden="true" />
        <div className="mx-auto grid max-w-[92rem] gap-16 px-5 pb-16 pt-10 lg:min-h-[780px] lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-20 lg:px-10 lg:pb-12 lg:pt-36">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -28, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 min-h-[430px] sm:min-h-[620px] lg:order-1 lg:min-h-[610px]"
          >
            <motion.div
              whileHover={reduceMotion ? undefined : { y: -5, scale: 1.008 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -left-8 right-3 top-5 bottom-4 overflow-hidden rounded-[2.5rem] shadow-editorial sm:-left-12 sm:right-10 sm:rounded-[4rem] lg:-left-16 lg:right-0"
            >
              <motion.div
                className="absolute inset-0"
                whileHover={reduceMotion ? undefined : { scale: 1.035, y: -8 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image
                  src="/editorial/hero-woodland-support.png"
                  alt="Two people walking and talking through a sunlit woodland"
                  fill
                  priority
                  sizes="(max-width: 1024px) 95vw, 52vw"
                  className="object-cover object-[54%_center]"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-tr from-graphite/20 via-transparent to-white/10" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-graphite/22 to-transparent" />
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -7, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-4 top-0 z-10 max-w-[250px] rounded-[1.35rem] border border-white/90 bg-white/80 p-4 shadow-[0_22px_55px_rgba(17,24,39,0.18)] backdrop-blur-2xl sm:-left-8 sm:top-7 lg:-left-12"
            >
              <p className="text-sm font-extrabold text-graphite">Medically supervised detox</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-graphite/70">
                <Check className="h-3.5 w-3.5 text-brand-2" /> Consultant-led care
              </p>
            </motion.div>
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, 8, 0] }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
              className="absolute -right-4 top-[38%] z-10 rounded-[1.35rem] border border-white/90 bg-white/80 p-4 shadow-[0_22px_55px_rgba(17,24,39,0.18)] backdrop-blur-2xl sm:-right-7 lg:-right-12"
            >
              <p className="text-sm font-extrabold text-graphite">One-to-one therapy</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-graphite/70">
                <Check className="h-3.5 w-3.5 text-brand-2" /> Tailored support
              </p>
            </motion.div>
            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
              className="absolute -bottom-4 left-[3%] z-10 hidden rounded-[1.35rem] border border-white/90 bg-white/80 p-4 shadow-[0_22px_55px_rgba(17,24,39,0.18)] backdrop-blur-2xl sm:block lg:-bottom-7 lg:left-0"
            >
              <p className="text-sm font-extrabold text-graphite">Residential rehabilitation</p>
              <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-graphite/70">
                <Check className="h-3.5 w-3.5 text-brand-2" /> Structured recovery plans
              </p>
            </motion.div>
          </motion.div>

          <div className="relative z-10 order-1 lg:order-2 lg:pl-2">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-brand/25 bg-brand-soft/65 px-4 py-2 text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-brand-ink"
            >
              <span className="h-2 w-2 rounded-full bg-brand" />
              Private alcohol rehab in the UK
            </motion.div>
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 max-w-[11ch] font-editorial text-[clamp(3.2rem,13vw,4.35rem)] font-extrabold leading-[0.92] tracking-[-0.045em] sm:max-w-none sm:text-[clamp(4rem,10vw,6rem)] sm:leading-[0.9] lg:text-[clamp(4.75rem,6.1vw,6.6rem)] lg:leading-[0.88] lg:tracking-[-0.07em]"
            >
              Finding the
              <br />
              <span className="inline-flex items-center">
                <span className="hero-word-portrait">
                  <Image
                    src="/editorial/hero-circle-support.png"
                    alt=""
                    fill
                    sizes="90px"
                    className="object-cover object-[38%_42%]"
                  />
                </span>
                <span className="text-brand-2">right</span>
              </span>{" "}
              place
              <br />
              for{" "}
              <span className="inline-flex items-center">
                <span className="hero-word-portrait hero-word-portrait-small">
                  <Image
                    src="/editorial/hero-circle-connection.png"
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover object-[32%_38%]"
                  />
                </span>
                recovery.
              </span>
            </motion.h1>
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-8 max-w-xl text-lg font-normal leading-8 text-muted"
            >
              Calm, clinically led support for alcohol dependency—built around
              the person, not just the diagnosis. Explore treatment with clear
              guidance and complete confidentiality.
            </motion.p>
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href={contactUrl}
                className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand px-7 font-bold text-brand-ink shadow-card transition duration-300 hover:-translate-y-1 hover:bg-[#ee8b76] hover:shadow-soft"
              >
                Find the right support
                <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
              </a>
              <a
                href={phoneHref}
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-graphite/15 bg-white/65 px-7 font-bold backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:bg-white"
              >
                <Phone className="h-5 w-5 text-brand-2" />
                Talk confidentially
              </a>
            </motion.div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.42 }}
              className="mt-6 flex items-center gap-2 text-sm text-muted"
            >
              <ShieldCheck className="h-4 w-4 text-brand-2" />
              Confidential guidance. No pressure and no judgement.
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mx-auto max-w-[92rem] px-5 lg:px-10"
        >
          <div className="grid grid-cols-2 border-y border-graphite/10 md:grid-cols-4">
            {[
              ["24/7", "Clinical support"],
              ["1-to-1", "Therapy"],
              ["6 Beds", "Private setting"],
              ["UK", "Admissions"],
            ].map(([value, label], index) => (
              <div
                key={value}
                className={`px-4 py-7 sm:px-7 md:py-8 ${
                  index > 0 ? "md:border-l md:border-graphite/10" : ""
                } ${index % 2 === 1 ? "border-l border-graphite/10" : ""} ${
                  index > 1 ? "border-t border-graphite/10 md:border-t-0" : ""
                }`}
              >
                <strong className="block text-3xl font-extrabold tracking-[-0.05em] sm:text-4xl">
                  {value}
                </strong>
                <span className="mt-1.5 block text-sm text-muted">{label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[82rem] px-5 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <SectionIntro
                eyebrow="Why people consider rehab"
                title={<>When drinking starts to change the shape of life.</>}
                text="People look for alcohol rehab for many reasons. Sometimes there is a crisis; sometimes life still looks outwardly normal, but alcohol is becoming harder to control or recover from."
              />
              <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-[2.5rem] shadow-editorial">
                <Image
                  src="/editorial/alcohol-at-home.jpg"
                  alt="A woman sitting alone at home with alcohol nearby"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover object-[center_42%] transition duration-[1200ms] hover:scale-[1.025]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/45 via-transparent to-transparent" />
                <p className="absolute bottom-6 left-6 right-6 max-w-sm font-editorial text-2xl leading-tight text-white">
                  The signs are not always dramatic. Sometimes they are woven into ordinary life.
                </p>
              </div>
            </div>
            <div className="space-y-5 lg:pt-24">
              {reasons.map((reason, index) => (
                <Reveal key={reason.number} delay={index * 0.08}>
                  <article className="reason-card group relative overflow-hidden rounded-[2rem] border border-graphite/8 bg-porcelain p-7 transition duration-500 hover:-translate-y-1 hover:shadow-card md:p-9">
                    <div className="flex gap-6 sm:gap-9">
                      <span className="font-editorial text-4xl text-brand-2/55">{reason.number}</span>
                      <div>
                        <h3 className="font-editorial text-3xl tracking-[-0.025em]">{reason.title}</h3>
                        <p className="mt-3 max-w-xl leading-7 text-muted">{reason.text}</p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
              <Reveal>
                <div className="rounded-[2rem] bg-graphite p-8 text-white md:p-10">
                  <MessageCircle className="h-8 w-8 text-brand" />
                  <p className="mt-8 font-editorial text-3xl leading-tight">
                    You do not need to reach a particular “rock bottom” before asking about alcohol treatment.
                  </p>
                  <a href={phoneHref} className="mt-6 inline-flex items-center gap-2 font-bold text-brand">
                    Talk through your options <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section id="options" className="relative bg-mist/55 py-24 md:py-32">
        <div className="paper-texture absolute inset-0 opacity-50" aria-hidden="true" />
        <div className="relative mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              eyebrow="Different types of alcohol rehab"
              title={<>One destination. <em className="font-normal text-brand-2">Several routes.</em></>}
              text="Alcohol treatment centres differ in intensity, setting and approach. The most suitable option depends on clinical need, home life, finances and how much structure is likely to help."
            />
            <a href={contactUrl} className="inline-flex items-center gap-2 font-bold">
              Get help comparing options <ArrowRight className="h-4 w-4 text-brand-2" />
            </a>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-12">
            {rehabTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <Reveal
                  key={type.title}
                  delay={index * 0.07}
                  className={
                    index === 0 || index === 3
                      ? "xl:col-span-7"
                      : "xl:col-span-5"
                  }
                >
                  <article className={`rehab-type-card group relative min-h-[500px] overflow-hidden rounded-[2.4rem] ${index === 1 || index === 2 ? "xl:min-h-[430px]" : "xl:min-h-[540px]"}`}>
                    <Image
                      src={type.image}
                      alt={type.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 58vw"
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/50 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                      <div className="mb-8 grid h-12 w-12 place-items-center rounded-full bg-white/14 backdrop-blur">
                        <Icon className="h-5 w-5 text-brand" />
                      </div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">{type.label}</p>
                      <h3 className="mt-3 font-editorial text-3xl leading-tight">{type.title}</h3>
                      <p className="mt-4 leading-7 text-white/70">{type.text}</p>
                      <a
                        href={type.href}
                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold transition hover:text-brand"
                        aria-label={`Understand ${type.title}`}
                      >
                        Understand this option
                        <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section id="compare" className="bg-graphite py-24 text-white md:py-32">
        <div className="mx-auto max-w-[82rem] px-5 lg:px-10">
          <SectionIntro
            eyebrow="NHS vs private alcohol rehab"
            title={<>Two systems. Different practical realities.</>}
            text="Both routes can support recovery. The useful question is not which sounds ‘best’, but which can provide clinically suitable care within a realistic timescale."
            light
          />
          <div className="mt-14 overflow-hidden rounded-[2.75rem] border border-white/10">
            <div className="grid lg:grid-cols-2">
              <article className="relative bg-white/[0.055] p-8 md:p-12">
                <div className="flex items-center justify-between gap-5">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/10">
                    <Landmark className="h-6 w-6 text-brand" />
                  </span>
                  <span className="rounded-full border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-white/60">Publicly funded</span>
                </div>
                <h3 className="mt-10 font-editorial text-5xl">NHS support</h3>
                <ul className="mt-8 space-y-5">
                  {[
                    "Free at the point of access",
                    "Local community-based services",
                    "May involve waiting lists or eligibility criteria",
                      "Funded residential placements may be limited",
                  ].map((item) => (
                    <li key={item} className="flex gap-3 text-white/72">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              <article className="relative overflow-hidden bg-brand p-8 text-brand-ink md:p-12">
                <div className="comparison-ring" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-5">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white/45">
                      <Sparkles className="h-6 w-6" />
                    </span>
                    <span className="rounded-full border border-brand-ink/15 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em]">Self-funded</span>
                  </div>
                  <h3 className="mt-10 font-editorial text-5xl">Private rehab</h3>
                  <ul className="mt-8 space-y-5">
                    {[
                      "Usually faster assessment and admission",
                      "Residential and outpatient choices",
                      "Greater choice of alcohol rehab centre and programme",
                      "Costs vary and should be explained clearly",
                    ].map((item) => (
                      <li key={item} className="flex gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </div>
            <div className="flex flex-col gap-5 border-t border-white/10 bg-white/[0.035] p-7 md:flex-row md:items-center md:justify-between md:px-12">
              <p className="max-w-2xl text-white/68">
                If you are searching for “alcohol rehab near me”, compare more
                than distance. Consider waiting time, treatment intensity,
                clinical oversight, family support and aftercare.
              </p>
              <a href={contactUrl} className="inline-flex items-center gap-2 font-bold text-brand">
                Compare your options <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="process" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[82rem] px-5 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[0.76fr_1.24fr]">
            <div>
              <SectionIntro
                eyebrow="What happens in alcohol rehab?"
                title={<>A structured path, with room for the individual.</>}
                text="How alcohol rehab works varies between providers, but a responsible programme should be based on assessment, therapeutic goals and continuing support—not a one-size-fits-all timetable."
              />
              <div className="relative mt-10 aspect-[5/6] overflow-hidden rounded-[2.5rem]">
                <Image
                  src="/editorial/recovery-path.jpg"
                  alt="A woman walking through a meadow towards an open landscape"
                  fill
                  sizes="(max-width: 1024px) 100vw, 34vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-6 bottom-6 rounded-[1.5rem] bg-white/95 p-5 shadow-card backdrop-blur">
                  <div className="flex items-center gap-3">
                    <BadgeCheck className="h-6 w-6 text-brand-2" />
                    <p className="text-sm font-semibold text-graphite">If physical dependence is possible, seek medical advice before stopping alcohol suddenly.</p>
                  </div>
                </div>
              </div>
            </div>
            <ol className="process-line relative space-y-3 lg:pt-14">
              {process.map((step, index) => (
                <Reveal key={step.title} delay={index * 0.05}>
                  <li className="group grid grid-cols-[64px_1fr] gap-5 rounded-[1.8rem] p-4 transition hover:bg-white hover:shadow-card md:grid-cols-[82px_1fr] md:p-6">
                    <span className="relative z-10 grid h-14 w-14 place-items-center rounded-full border border-brand/40 bg-cream font-editorial text-xl text-brand-2 md:h-16 md:w-16">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="border-b border-graphite/10 pb-7">
                      <h3 className="font-editorial text-3xl">{step.title}</h3>
                      <p className="mt-3 max-w-xl leading-7 text-muted">{step.text}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24 md:pb-32 lg:px-10">
        <Reveal className="mx-auto max-w-[92rem]">
          <div className="image-led-break relative min-h-[560px] overflow-hidden rounded-[2.5rem] md:min-h-[680px] md:rounded-[3.5rem]">
            <Image
              src="/editorial/path-forward.jpg"
              alt="A winding path through open countryside in warm evening light"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-graphite/80 via-graphite/52 to-graphite/15" />
            <div className="absolute inset-0 flex items-end p-7 md:items-center md:p-14 lg:p-20">
              <blockquote className="max-w-3xl rounded-[2rem] border border-white/15 bg-graphite/72 p-7 text-white shadow-2xl backdrop-blur-md md:p-10 lg:p-12">
                <p className="editorial-kicker text-brand">Recovery beyond treatment</p>
                <p className="mt-6 font-editorial text-[clamp(2.35rem,4vw,4.5rem)] leading-[1.02] tracking-[-0.04em]">
                  “A good rehab programme should help make life outside treatment feel possible again.”
                </p>
                <p className="mt-7 max-w-xl text-base leading-7 text-white/85 md:text-lg md:leading-8">
                  That means practical planning, relationships, routine and support after the residential or outpatient programme ends.
                </p>
              </blockquote>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="relative overflow-hidden border-y border-graphite/8 bg-porcelain py-24 md:py-32">
        <div className="paper-texture absolute inset-0 opacity-40" aria-hidden="true" />
        <div className="relative mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <SectionIntro
              eyebrow="Explore recovery guides"
              title={<>Recovery is bigger than a stay in rehab.</>}
              text="Explore original Wellbourne Clinic articles about treatment, family relationships, mental health and life after rehab. Together, they provide useful context when comparing alcohol rehabilitation programmes."
            />
            <Reveal className="lg:pb-2">
              <p className="max-w-xl text-lg leading-8 text-muted">
                A strong programme should help someone understand their alcohol
                use, practise new ways of coping and build support beyond the
                treatment setting. These guides explain some of the approaches
                and experiences that may form part of that wider process.
              </p>
            </Reveal>
          </div>

          <div
            className="no-scrollbar mt-12 flex gap-2 overflow-x-auto pb-2"
            aria-label="Filter recovery guides"
          >
            {recoveryCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveRecoveryCategory(category)}
                aria-pressed={activeRecoveryCategory === category}
                className={`shrink-0 rounded-full px-5 py-3 text-sm font-bold transition ${
                  activeRecoveryCategory === category
                    ? "bg-graphite text-white shadow-card"
                    : "border border-graphite/10 bg-white/80 text-muted hover:-translate-y-0.5 hover:border-brand hover:text-graphite"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <motion.div
            layout
            className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            {visibleRecoveryArticles.map((article, index) => (
              <motion.article
                layout
                key={article.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.035, 0.2),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group overflow-hidden rounded-[2.25rem] border border-graphite/8 bg-white shadow-[0_16px_40px_rgba(17,24,39,0.055)] transition duration-500 hover:-translate-y-2 hover:shadow-[0_28px_70px_rgba(17,24,39,0.14)] ${
                  article.featured && activeRecoveryCategory === "All guides"
                    ? "md:col-span-2"
                    : ""
                }`}
              >
                <a
                  href={article.href}
                  target="_blank"
                  rel="noreferrer"
                  className={`grid h-full ${
                    article.featured && activeRecoveryCategory === "All guides"
                      ? "md:grid-cols-[1.08fr_0.92fr]"
                      : "grid-rows-[220px_1fr]"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden ${
                      article.featured && activeRecoveryCategory === "All guides"
                        ? "min-h-[280px] md:min-h-[430px]"
                        : ""
                    }`}
                  >
                    <Image
                      src={article.image}
                      alt={article.alt}
                      fill
                      sizes={
                        article.featured
                          ? "(max-width: 768px) 100vw, 55vw"
                          : "(max-width: 768px) 100vw, 33vw"
                      }
                      className="object-cover transition duration-[900ms] ease-out group-hover:scale-[1.055]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite/38 via-transparent to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-graphite px-4 py-2 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-lg">
                      {article.category}
                    </span>
                  </div>
                  <div className="flex min-h-[250px] flex-col p-7 md:p-8">
                    <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-2">
                      Further reading
                    </p>
                    <h3
                      className={`mt-4 font-semibold leading-[1.08] tracking-[-0.035em] ${
                        article.featured && activeRecoveryCategory === "All guides"
                          ? "text-3xl md:text-4xl"
                          : "text-2xl"
                      }`}
                    >
                      {article.title}
                    </h3>
                    <p className="mt-4 leading-7 text-muted">{article.summary}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-7 text-sm font-bold">
                      Read the article
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-soft transition duration-300 group-hover:translate-x-1 group-hover:bg-brand">
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </span>
                  </div>
                </a>
              </motion.article>
            ))}
          </motion.div>

          <div className="mt-8 flex flex-col gap-3 rounded-[1.5rem] border border-graphite/8 bg-white/70 px-6 py-5 text-sm text-muted backdrop-blur md:flex-row md:items-center md:justify-between">
            <p>
              These articles are general educational resources and do not replace
              an individual medical or clinical assessment.
            </p>
            <a
              href="https://thewellbourneclinic.co.uk/drug-alcohol-news/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 font-bold text-graphite"
            >
              View all Wellbourne articles <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sage py-24 md:py-32">
        <div className="choice-blob" aria-hidden="true" />
        <div className="relative mx-auto max-w-[82rem] px-5 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-end">
            <SectionIntro
              eyebrow="How to choose the right rehab"
              title={<>Look beyond the brochure.</>}
              text="A comfortable setting can help, but the important questions are about assessment, staff qualifications, therapy, safeguarding, family involvement and aftercare support."
            />
            <Reveal className="lg:pb-2">
              <p className="max-w-xl text-lg leading-8 text-graphite/65">
                Ask providers to explain their approach in plain language. Check
                whether the service is appropriately regulated, who delivers
                clinical care, how progress is reviewed and what happens if your
                needs change.
              </p>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {choiceFactors.map((factor, index) => {
              const Icon = factor.icon;
              return (
                <Reveal key={factor.title} delay={index * 0.05}>
                  <article className="group h-full rounded-[1.8rem] border border-graphite/8 bg-white/66 p-6 backdrop-blur transition duration-300 hover:-translate-y-2 hover:bg-white hover:shadow-card">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-graphite text-white transition group-hover:rotate-3 group-hover:bg-brand-2">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="mt-8 font-editorial text-2xl">{factor.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted">{factor.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[82rem] px-5 lg:px-10">
          <div className="cost-panel overflow-hidden rounded-[3rem] bg-porcelain shadow-card">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[470px] overflow-hidden">
                <Image
                  src="/editorial/nature-horizon.jpg"
                  alt="A calm natural horizon beneath a wide evening sky"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-graphite/65 via-graphite/10 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <PoundSterling className="h-9 w-9 text-brand" />
                  <p className="mt-6 font-editorial text-4xl leading-tight">
                    The cost of alcohol rehab matters. So does understanding what the fee includes.
                  </p>
                </div>
              </div>
              <div className="p-7 md:p-10 lg:p-12">
                <p className="editorial-kicker text-brand-2">Cost of alcohol rehab</p>
                <h2 className="mt-5 font-editorial text-5xl leading-none tracking-[-0.04em]">
                  Compare costs on a like-for-like basis.
                </h2>
                <div className="mt-8 flex flex-wrap gap-2">
                  {costOptions.map((option, index) => (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setActiveCost(index)}
                      className={`rounded-full px-5 py-3 text-sm font-bold transition ${
                        activeCost === index
                          ? "bg-graphite text-white shadow-card"
                          : "border border-graphite/10 bg-white text-muted hover:border-brand"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
                <motion.div
                  key={activeCost}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-7 rounded-[2rem] border border-graphite/8 bg-white p-7"
                >
                  <p className="text-sm font-bold uppercase tracking-[0.14em] text-brand-2">{costOptions[activeCost].title}</p>
                  <p className="mt-4 font-editorial text-4xl">{costOptions[activeCost].price}</p>
                  <p className="mt-4 leading-7 text-muted">{costOptions[activeCost].note}</p>
                </motion.div>
                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  {["Ask for a written breakdown", "Check detox and aftercare", "Understand medication fees", "Clarify cancellation terms"].map((item) => (
                    <div key={item} className="flex items-center gap-2 text-sm font-semibold text-muted">
                      <Check className="h-4 w-4 text-brand-2" /> {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-porcelain py-24 md:py-32">
        <div className="mx-auto grid max-w-[82rem] gap-14 px-5 lg:grid-cols-[0.76fr_1.24fr] lg:px-10">
          <div>
            <SectionIntro
              eyebrow="Common questions"
              title={<>The things people often ask first.</>}
              text="Clear answers can make choosing alcohol rehab feel more manageable. These are general UK-focused starting points, not personal medical advice."
            />
            <div className="mt-9 inline-flex items-center gap-3 rounded-full bg-brand-soft px-5 py-3 text-sm font-semibold">
              <LockKeyhole className="h-4 w-4" />
              Enquiries are treated confidentially
            </div>
          </div>
          <Reveal>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="overflow-hidden rounded-[1.5rem] border border-graphite/8 bg-white px-6 shadow-[0_8px_30px_rgba(17,24,39,0.035)]"
                >
                  <AccordionTrigger className="py-6 text-left font-editorial text-xl hover:no-underline md:text-2xl">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 text-base leading-7 text-muted">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>

      <section id="guides" className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionIntro
              eyebrow="Helpful guides"
              title={<>Nine alcohol rehab guides to read at your own pace.</>}
              text="In-depth guides to private rehab in the UK, residential treatment, cost, likely programme length, family support and life after alcohol rehabilitation."
            />
            <span className="text-sm font-bold uppercase tracking-[0.16em] text-muted">9 essential reads</span>
          </div>
          <div className="mt-14 grid auto-rows-[310px] gap-5 md:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide, index) => (
              <Reveal
                key={guide.title}
                delay={(index % 4) * 0.04}
                className={guide.featured ? "md:row-span-2 lg:col-span-2" : ""}
              >
                <Link
                  href={`/guides/${guide.slug}`}
                  className="guide-card group relative block h-full overflow-hidden rounded-[2rem] bg-graphite"
                  aria-label={`Read ${guide.title}`}
                >
                    <Image
                      src={guide.image}
                      alt={guide.alt}
                      fill
                      sizes={guide.featured ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 768px) 100vw, 25vw"}
                      className="object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-graphite/92 via-graphite/12 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-7">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand">{guide.category}</p>
                      <h3 className={`mt-3 font-editorial leading-tight ${guide.featured ? "text-4xl md:text-5xl" : "text-2xl"}`}>
                        {guide.title}
                      </h3>
                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold opacity-75 transition group-hover:opacity-100">
                        Read guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                      </span>
                    </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-5 lg:px-10 lg:pb-10">
        <div className="final-cta relative mx-auto max-w-[88rem] overflow-hidden rounded-[3rem] bg-graphite px-6 py-20 text-white md:px-14 md:py-24 lg:px-20">
          <div className="final-cta-glow" aria-hidden="true" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-4xl">
              <div className="flex items-center gap-3 text-brand">
                <HeartHandshake className="h-6 w-6" />
                <p className="text-xs font-bold uppercase tracking-[0.2em]">A supportive next step</p>
              </div>
              <h2 className="mt-7 font-editorial text-[clamp(3.2rem,6vw,6.5rem)] leading-[0.9] tracking-[-0.05em]">
                You can explore alcohol rehab options before deciding what comes next.
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/65">
                Speak confidentially about your situation and compare suitable
                treatment routes. A conversation should help you understand your
                choices—not pressure you into making a decision.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a href={phoneHref} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-brand px-7 font-bold text-brand-ink transition hover:-translate-y-1 hover:bg-white">
                <Phone className="h-5 w-5" /> Call {phoneNumber}
              </a>
              <a href={contactUrl} className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/20 px-7 font-bold transition hover:bg-white hover:text-graphite">
                Send a private enquiry <ArrowRight className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-cream py-12">
        <div className="mx-auto max-w-[88rem] px-5 lg:px-10">
          <div className="grid gap-10 border-b border-graphite/10 pb-10 md:grid-cols-[1fr_auto_auto]">
            <div>
              <Image src="/mainlogo.png" alt="Wellbourne" width={170} height={65} className="h-auto w-[160px]" />
              <p className="mt-5 max-w-md text-sm leading-6 text-muted">
                A UK-focused guide to understanding alcohol rehab, comparing
                treatment options and asking better questions before choosing a
                service.
              </p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em]">Explore</p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-muted">
                <a href="#options">Treatment options</a>
                <a href="#compare">NHS vs private</a>
                <a href="#process">What happens in rehab</a>
                <a href="#guides">Helpful guides</a>
              </div>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em]">Contact</p>
              <div className="mt-5 flex flex-col gap-3 text-sm text-muted">
                <a href={phoneHref}>{phoneNumber}</a>
                <a href={contactUrl}>Private enquiry</a>
                <a href={mainSiteUrl}>The Wellbourne Clinic</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} Alcohol Rehab UK. All rights reserved.</p>
            <p>This website does not provide emergency or medical advice.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
