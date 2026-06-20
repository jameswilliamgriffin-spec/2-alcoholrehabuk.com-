import { WellbourneMicrosite } from "@/components/wellbourne-microsite";

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How much does alcohol rehab cost in the UK?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The cost of alcohol rehab varies. NHS and local authority services are generally free, while private alcohol rehab is self-funded and priced according to the centre, clinical support, room type and length of stay.",
        },
      },
      {
        "@type": "Question",
        name: "How long does alcohol rehab last?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There is no single ideal duration. Residential alcohol rehab often lasts several weeks, while some people need a longer stay or continuing outpatient support.",
        },
      },
      {
        "@type": "Question",
        name: "What happens in alcohol rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alcohol rehabilitation normally includes assessment, therapy, recovery planning and aftercare. Where clinically needed, medically supported withdrawal may also form part of treatment.",
        },
      },
      {
        "@type": "Question",
        name: "Does the NHS provide alcohol rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "NHS and council-funded alcohol services can provide assessment, counselling, medication, recovery groups and referrals. Local provision, eligibility and waiting times vary.",
        },
      },
      {
        "@type": "Question",
        name: "Can I work while attending alcohol rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Outpatient treatment may sometimes fit around work. Residential alcohol rehab usually requires taking leave because residents live at the centre and follow a full therapeutic programme.",
        },
      },
      {
        "@type": "Question",
        name: "Is residential alcohol rehab worth it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Residential rehab can be valuable for people who need structure, intensive therapeutic support or time away from triggers, but it is not automatically the right option for everyone.",
        },
      },
      {
        "@type": "Question",
        name: "What happens after alcohol rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Aftercare may include ongoing therapy, peer-support meetings, wellbeing check-ins, family support, healthy routines and relapse-prevention planning.",
        },
      },
      {
        "@type": "Question",
        name: "Can family members be involved in rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some alcohol treatment centres offer family education, joint sessions or guidance on communication and boundaries, with the person’s consent.",
        },
      },
      {
        "@type": "Question",
        name: "What therapies are used in alcohol rehabilitation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Programmes may use cognitive behavioural therapy, motivational approaches, individual counselling, group therapy, peer support, family interventions and relapse-prevention work.",
        },
      },
      {
        "@type": "Question",
        name: "What are the success rates of alcohol rehab?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Alcohol rehab success rates cannot be reduced to one reliable percentage because programmes, definitions of success and follow-up periods differ. Guaranteed outcomes should be treated cautiously.",
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <WellbourneMicrosite />
    </>
  );
}
