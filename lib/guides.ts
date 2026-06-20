export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  image: string;
  alt: string;
  featured?: boolean;
  readingTime: string;
  intro: string;
  keyPoints: string[];
  sections: GuideSection[];
  faq: GuideFaq[];
};

export const guides: Guide[] = [
  {
    slug: "what-happens-in-alcohol-rehab",
    title: "What Happens in Alcohol Rehab?",
    seoTitle: "What Happens in Alcohol Rehab? A UK Treatment Guide",
    description:
      "Learn what happens in alcohol rehab in the UK, from assessment and supported detox to therapy, daily routines, recovery planning and aftercare.",
    category: "Inside treatment",
    image: "/editorial/clinical-assessment.jpg",
    alt: "A clinician preparing for a thoughtful alcohol treatment assessment",
    featured: true,
    readingTime: "9 min read",
    intro:
      "Alcohol rehab is not one single treatment or timetable. It is a structured process that brings assessment, therapeutic support and practical recovery planning together. Understanding the usual stages can make it easier to compare programmes and ask informed questions before choosing a provider.",
    keyPoints: [
      "Treatment should begin with an individual physical, psychological and social assessment.",
      "A medically supported detox may be needed, but detox alone is not rehabilitation.",
      "Therapy, routine and recovery planning form the main body of a rehab programme.",
      "Good providers explain how aftercare works before treatment ends.",
    ],
    sections: [
      {
        heading: "The first step: a confidential assessment",
        paragraphs: [
          "Before an alcohol rehab programme begins, a provider should take time to understand the person rather than only recording how much they drink. A responsible assessment considers alcohol use, withdrawal history, physical health, prescribed medication, mental health, home circumstances, previous treatment and immediate safety concerns.",
          "This information helps the clinical team decide whether residential or outpatient care may be suitable and whether withdrawal needs medical supervision. It is also the point at which a person can explain what they want life to look like beyond alcohol.",
        ],
      },
      {
        heading: "Detox and withdrawal support",
        paragraphs: [
          "People who are physically dependent on alcohol can experience dangerous withdrawal symptoms if they stop suddenly. Where dependence is possible, medical advice is important. A supported alcohol detox may involve monitoring, medication and regular review by appropriately qualified professionals.",
          "Not everyone entering alcohol rehabilitation needs detox, and detox should not be presented as the whole treatment. It manages the immediate physical withdrawal period; rehabilitation addresses the patterns, pressures and emotional difficulties connected with drinking.",
        ],
      },
      {
        heading: "What a typical day may include",
        paragraphs: [
          "Residential alcohol rehab usually follows a planned daily rhythm. The exact timetable varies, but days may include individual counselling, facilitated groups, educational workshops, wellbeing activities, shared meals, reflection and time to rest. Structure can reduce day-to-day uncertainty while new coping strategies are practised.",
          "Outpatient programmes use many of the same therapeutic elements, but sessions take place around life at home. This can preserve work and family routines, although it also means continuing to encounter familiar triggers during treatment.",
        ],
        bullets: [
          "Individual therapy focused on personal patterns and goals",
          "Group work that combines professional facilitation with peer experience",
          "Education about cravings, relapse warning signs and emotional regulation",
          "Practical planning for relationships, work, sleep and healthy routines",
        ],
      },
      {
        heading: "Therapy should have a clear purpose",
        paragraphs: [
          "Alcohol rehab centres may use cognitive behavioural therapy, motivational approaches, trauma-aware work, relapse-prevention methods, family interventions and peer support. The presence of a long therapy list is less important than whether the provider can explain why an approach is appropriate and who is qualified to deliver it.",
          "Therapy is not about forcing disclosure or producing a dramatic breakthrough. It should create enough safety to examine drinking patterns honestly, build practical skills and test different ways of responding to stress, conflict, loneliness or cravings.",
        ],
      },
      {
        heading: "Preparing to leave alcohol rehab",
        paragraphs: [
          "Discharge planning should begin before the final day. A useful plan identifies likely triggers, early warning signs, supportive people, continuing therapy, recovery meetings, medication reviews and the steps to take after a lapse. It should fit the person’s real home and work circumstances.",
          "Ask how long aftercare lasts, what is included in the treatment fee and how quickly support is available if difficulties arise. Recovery continues after rehab; the transition deserves the same care as admission.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I use my phone in alcohol rehab?",
        answer:
          "Policies vary. Some residential centres restrict phone use during the first days or during therapy, while others allow scheduled access. Ask before admission, especially if you have caring or work responsibilities.",
      },
      {
        question: "Do all alcohol rehab programmes include detox?",
        answer:
          "No. Detox is recommended according to physical dependence and clinical assessment. Some people need medically supported withdrawal; others begin therapeutic rehabilitation without detox.",
      },
      {
        question: "Is alcohol rehab confidential?",
        answer:
          "Providers should explain how personal and medical information is stored and shared. There may be limited exceptions where safeguarding or immediate safety concerns require action.",
      },
    ],
  },
  {
    slug: "cost-of-alcohol-rehab-uk",
    title: "Cost of Alcohol Rehab",
    seoTitle: "Cost of Alcohol Rehab in the UK: What Fees Include",
    description:
      "Compare the cost of alcohol rehab in the UK, including NHS services, private residential programmes, outpatient treatment and questions to ask about fees.",
    category: "Planning care",
    image: "/editorial/book-and-tea.jpg",
    alt: "A notebook, pen and warm drink used while researching treatment options",
    readingTime: "8 min read",
    intro:
      "The cost of alcohol rehab varies because programmes differ in clinical input, setting, length and what is included after discharge. Price matters, but the most useful comparison is not simply the lowest weekly fee. It is whether a programme is suitable, transparent and able to provide the support it promises.",
    keyPoints: [
      "NHS and council-funded alcohol services are usually free at the point of access.",
      "Private residential rehab fees reflect staffing, accommodation, programme length and clinical needs.",
      "Ask for a written breakdown rather than relying on a headline price.",
      "Clarify medication, detox, transport and aftercare costs before admission.",
    ],
    sections: [
      {
        heading: "NHS and local authority alcohol services",
        paragraphs: [
          "Community alcohol treatment provided through the NHS or local authority is generally free. Services can include assessment, key-worker appointments, counselling, medication, groups and referrals to specialist care. What is available differs by area, and some services have eligibility criteria or waiting periods.",
          "Funded residential rehab placements may be possible in certain circumstances, but access is not automatic. A GP or local drug and alcohol service can explain the pathway in your area.",
        ],
      },
      {
        heading: "What affects private residential rehab costs?",
        paragraphs: [
          "Private alcohol rehab is self-funded. Fees can vary according to the length of stay, staff-to-resident ratio, clinical oversight, accommodation, location and whether a medically supported detox is required. A higher price does not automatically mean better treatment, just as a lower price does not necessarily mean poor care.",
          "Look closely at what is being purchased. The therapeutic programme, staff qualifications, safeguarding, medical cover and aftercare are more meaningful than luxury language or hotel-style extras.",
        ],
        bullets: [
          "Initial medical and psychological assessment",
          "Medication and monitoring during supported withdrawal",
          "Individual and group therapy",
          "Accommodation, meals and wellbeing activities",
          "Discharge planning and continuing aftercare",
        ],
      },
      {
        heading: "Outpatient treatment fees",
        paragraphs: [
          "Private outpatient treatment may be charged by session or as a programme. The total depends on session frequency, practitioner qualifications, psychiatric or medical input and how long support continues. It may cost less than residential care because accommodation and continuous staffing are not included.",
          "When comparing packages, ask how missed sessions are handled, whether family work is included and whether contact between appointments is available.",
        ],
      },
      {
        heading: "Questions to ask before paying",
        paragraphs: [
          "A reputable provider should be willing to explain fees clearly and give you time to understand the terms. Avoid making a decision based only on urgency, a limited-time discount or a claimed success rate.",
        ],
        bullets: [
          "Is the assessment included in the quoted price?",
          "Are detox medication and external appointments charged separately?",
          "What happens if the recommended length of stay changes?",
          "How much aftercare is included, and for how long?",
          "What are the cancellation and early-departure terms?",
        ],
      },
      {
        heading: "Balancing affordability and suitability",
        paragraphs: [
          "The right decision should be financially realistic and clinically appropriate. If residential treatment is unaffordable, ask about local services, outpatient care, mutual-aid groups and whether a provider offers different levels of support.",
          "No ethical service should suggest that recovery depends on purchasing the most expensive option. Good decision-making comes from comparing needs, evidence, access and continuing support together.",
        ],
      },
    ],
    faq: [
      {
        question: "Is alcohol rehab free in the UK?",
        answer:
          "NHS and local authority alcohol services are generally free. Private residential and outpatient treatment is normally self-funded.",
      },
      {
        question: "Does private health insurance cover alcohol rehab?",
        answer:
          "Some policies cover part of addiction treatment, but terms and approved providers vary. Contact the insurer before admission and ask the rehab centre whether it works with your policy.",
      },
      {
        question: "Is aftercare included in rehab fees?",
        answer:
          "Sometimes, but not always. Ask what format aftercare takes, how long it lasts and whether additional therapy or reviews cost extra.",
      },
    ],
  },
  {
    slug: "nhs-vs-private-alcohol-rehab",
    title: "NHS vs Private Alcohol Rehab",
    seoTitle: "NHS vs Private Alcohol Rehab in the UK: Compare Options",
    description:
      "Compare NHS and private alcohol rehab in the UK, including access, waiting times, residential treatment, costs, clinical support and aftercare.",
    category: "Compare options",
    image: "/editorial/open-conversation.jpg",
    alt: "Two people openly discussing different alcohol rehab options",
    readingTime: "9 min read",
    intro:
      "NHS and private alcohol treatment can both support recovery, but they operate differently. The practical choice often depends on urgency, clinical need, local availability, finances and whether someone needs residential structure or can engage safely from home.",
    keyPoints: [
      "NHS treatment is usually free but local provision and waiting times vary.",
      "Private treatment usually offers faster access and greater choice, but it is self-funded.",
      "Both routes should assess risk and explain the proposed treatment clearly.",
      "The best option is the one that is safe, suitable and realistically accessible.",
    ],
    sections: [
      {
        heading: "What NHS alcohol services can provide",
        paragraphs: [
          "NHS and council-commissioned services commonly provide community assessment, structured appointments, counselling, recovery groups, medication and support for physical or mental health needs. A GP can be a starting point, but many local alcohol services also accept self-referrals.",
          "The exact offer depends on where you live. Some areas provide intensive day programmes or pathways to residential placements; others focus mainly on community treatment.",
        ],
      },
      {
        heading: "How private alcohol rehab differs",
        paragraphs: [
          "Private providers are funded directly by the person, family or insurer. They can often arrange assessment and admission quickly and may offer a choice of residential, day-care and outpatient programmes.",
          "Greater speed and choice can be valuable when alcohol use is escalating or a narrow window of willingness has opened. However, private status alone does not guarantee quality. Regulation, clinical governance, staff qualifications and aftercare still need careful scrutiny.",
        ],
      },
      {
        heading: "Residential versus community treatment",
        paragraphs: [
          "Most NHS alcohol treatment happens in the community. This allows people to remain at home and maintain some responsibilities, but it may be difficult when the home environment is unstable or heavily associated with drinking.",
          "Private residential rehab provides distance from alcohol and a full daily programme. This intensity can help some people, but it also requires time away from work, family and ordinary life. A careful assessment should guide the level of care.",
        ],
      },
      {
        heading: "Comparing the two routes",
        paragraphs: [
          "When considering NHS vs private alcohol rehab, compare the actual service available rather than broad labels. A strong local community programme may be more useful than an unsuitable residential placement, while rapid private admission may be important when waiting would create additional risk.",
        ],
        bullets: [
          "How quickly can assessment and treatment begin?",
          "Is medically supported withdrawal available if needed?",
          "How much individual therapy is included?",
          "Can family members receive guidance or support?",
          "What happens after the main programme ends?",
        ],
      },
      {
        heading: "Using more than one source of support",
        paragraphs: [
          "The routes are not always mutually exclusive. Someone may begin with a local service, enter private residential care and return to NHS community support afterwards. Others may combine private therapy with free peer-support meetings.",
          "Continuity matters. Whichever route you choose, ask how information, medication and aftercare will be coordinated when moving between services.",
        ],
      },
    ],
    faq: [
      {
        question: "Can the NHS refer someone to private rehab?",
        answer:
          "Local authorities sometimes fund residential placements with independent providers, but eligibility and availability vary. A local alcohol service can explain the assessment and funding process.",
      },
      {
        question: "Is private alcohol rehab better than NHS treatment?",
        answer:
          "Not automatically. Private care may provide faster access and residential choice, while NHS services offer free local support. Suitability, quality and continuity are more important than the funding label.",
      },
      {
        question: "Can I move from NHS treatment to private rehab?",
        answer:
          "Yes. Ask both services how medication, risk information and continuing support can be coordinated.",
      },
    ],
  },
  {
    slug: "residential-alcohol-rehab",
    title: "Residential Alcohol Rehab Explained",
    seoTitle: "Residential Alcohol Rehab UK: What to Expect",
    description:
      "Understand residential alcohol rehab in the UK, including who it may suit, daily routines, therapy, detox, programme quality and preparing to return home.",
    category: "Treatment types",
    image: "/editorial/residential-routine.jpg",
    alt: "A resident pausing during a structured wellbeing activity",
    readingTime: "8 min read",
    intro:
      "Residential alcohol rehab provides accommodation and a structured treatment programme in the same setting. It offers time away from everyday access to alcohol and familiar pressures, but the value of residential care comes from its clinical and therapeutic work—not simply from being somewhere different.",
    keyPoints: [
      "Residents live at the treatment centre for the agreed programme.",
      "Residential care can provide structure, observation and distance from triggers.",
      "Programme quality depends on assessment, qualified staff, therapy and aftercare.",
      "A plan for returning home should be part of treatment from the beginning.",
    ],
    sections: [
      {
        heading: "Who may benefit from residential rehab?",
        paragraphs: [
          "Residential treatment may be considered when alcohol use is severe, previous community treatment has not been enough, the home environment is unsafe or unstable, or someone needs intensive therapeutic support. It can also help when daily routines and relationships have become closely tied to drinking.",
          "It is not automatically necessary for everyone. Some people recover well through outpatient treatment, local services and strong support at home.",
        ],
      },
      {
        heading: "Living at an alcohol rehab centre",
        paragraphs: [
          "Residents usually follow a planned timetable with therapy, groups, meals, wellbeing activities and personal time. Clear routines can support sleep, nutrition and regular engagement after a period when alcohol has made everyday life unpredictable.",
          "Centres have different rules concerning visitors, phones, leaving the grounds, medication and personal belongings. Ask for these policies before admission so that practical arrangements are not a surprise.",
        ],
      },
      {
        heading: "Clinical support and detox",
        paragraphs: [
          "If physical dependence is identified, medically supported withdrawal may take place at the centre or through a linked clinical service. Confirm who prescribes medication, how residents are monitored and what emergency arrangements are in place.",
          "After withdrawal, the emphasis should shift towards rehabilitation: understanding drinking, developing coping skills, addressing mental health and preparing for life outside the protected environment.",
        ],
      },
      {
        heading: "What quality looks like",
        paragraphs: [
          "A peaceful building can make treatment more comfortable, but surroundings do not replace good care. Ask how the service is regulated, who leads clinical decisions, how therapists are qualified and how progress is reviewed.",
        ],
        bullets: [
          "Individualised assessment and care planning",
          "Clear safeguarding and medication procedures",
          "A balanced programme rather than constant unstructured group work",
          "Respectful, non-judgemental communication",
          "Specific aftercare and relapse-prevention planning",
        ],
      },
      {
        heading: "Returning home after residential care",
        paragraphs: [
          "Leaving rehab can bring relief, optimism and anxiety at the same time. The routines and reduced access to alcohol inside treatment cannot be copied perfectly at home, so plans need to be practical.",
          "Continuing therapy, peer support, family boundaries, meaningful activity and prompt contact after warning signs can all help. A good residential programme prepares for this transition rather than treating discharge as the finish line.",
        ],
      },
    ],
    faq: [
      {
        question: "Can family visit during residential alcohol rehab?",
        answer:
          "Often, but visiting policies vary and may be limited early in treatment. Some centres also offer planned family sessions.",
      },
      {
        question: "Do you have your own room in residential rehab?",
        answer:
          "Some centres offer private rooms, while others use shared accommodation. Ask what is included in the quoted fee.",
      },
      {
        question: "Can you leave residential rehab early?",
        answer:
          "Adults can generally choose to leave, although staff should discuss risks and safer alternatives. Check the provider’s financial terms for early departure.",
      },
    ],
  },
  {
    slug: "how-long-does-alcohol-rehab-last",
    title: "How Long Does Rehab Last?",
    seoTitle: "How Long Does Alcohol Rehab Last in the UK?",
    description:
      "Learn how long alcohol rehab may last, what affects programme length and why detox, residential treatment and aftercare should be considered separately.",
    category: "Planning care",
    image: "/editorial/morning-walk.jpg",
    alt: "A quiet morning walk representing time and steady progress in recovery",
    readingTime: "7 min read",
    intro:
      "There is no single length of alcohol rehab that works for everyone. Programmes may last from several weeks to several months, while outpatient and aftercare support can continue much longer. The right timescale depends on need, progress and what support will be available afterwards.",
    keyPoints: [
      "Detox length and rehabilitation length are not the same thing.",
      "Residential programmes commonly last several weeks, but formats vary.",
      "Longer is not automatically better; treatment must remain purposeful.",
      "Aftercare can continue for months after the main programme.",
    ],
    sections: [
      {
        heading: "Why programme lengths vary",
        paragraphs: [
          "Alcohol use develops within a person’s health, relationships, responsibilities and emotional life. Someone with a long history of dependence, repeated relapse, complex mental health needs or an unstable home may need more time and support than someone seeking help earlier.",
          "Providers should recommend a duration after assessment and review it as treatment progresses. Be cautious of guarantees tied to a fixed number of days.",
        ],
      },
      {
        heading: "Detox is only one stage",
        paragraphs: [
          "Supported withdrawal may last days rather than weeks, depending on clinical circumstances. Feeling physically clearer afterwards can be significant, but it does not mean the underlying drinking patterns have been resolved.",
          "Rehabilitation takes longer because it involves therapy, practice, relationship work and planning for future triggers.",
        ],
      },
      {
        heading: "Shorter and longer residential programmes",
        paragraphs: [
          "Short residential stays may provide assessment, stabilisation and an introduction to recovery work. Longer programmes allow more time to practise skills, address complex issues and prepare for discharge.",
          "The relevant question is what the programme does with the available time. A well-planned shorter stay linked to strong continuing care may be more useful than a longer stay with little individual focus.",
        ],
      },
      {
        heading: "Outpatient and continuing care",
        paragraphs: [
          "Outpatient alcohol treatment may run for several months because sessions are spread around life at home. Frequency may reduce as stability grows. This gradual approach can help someone apply recovery skills in real situations between appointments.",
          "Aftercare can include weekly groups, individual therapy, recovery meetings and periodic check-ins. Ask whether there is a clear end point or a flexible step-down plan.",
        ],
      },
      {
        heading: "Choosing a realistic timescale",
        paragraphs: [
          "Consider clinical recommendations alongside work, caring responsibilities, finances and the home environment. If a full recommended residential stay is not possible, ask what alternatives or follow-on support could reduce the gap.",
          "Treatment length matters, but engagement, programme quality and the support available afterwards matter too.",
        ],
      },
    ],
    faq: [
      {
        question: "Is 28 days the standard length of alcohol rehab?",
        answer:
          "Twenty-eight days is a familiar programme format, not a universal clinical standard. Some people need shorter stabilisation or longer therapeutic support.",
      },
      {
        question: "How long is alcohol detox?",
        answer:
          "The timescale varies and should be assessed medically. Detox is usually much shorter than the wider rehabilitation programme.",
      },
      {
        question: "Can rehab be extended?",
        answer:
          "Often, subject to clinical agreement, availability and funding. Ask how progress and programme length are reviewed.",
      },
    ],
  },
  {
    slug: "can-you-work-during-alcohol-rehab",
    title: "Can You Work During Rehab?",
    seoTitle: "Can You Work During Alcohol Rehab? UK Practical Guide",
    description:
      "Explore whether you can work during alcohol rehab, including residential leave, outpatient treatment, confidentiality and planning a return to work.",
    category: "Everyday questions",
    image: "/editorial/daily-routine.jpg",
    alt: "A man tending houseplants as part of an ordinary daily routine",
    readingTime: "7 min read",
    intro:
      "Whether you can continue working during alcohol rehab depends mainly on the type of treatment and how alcohol is affecting your health. Outpatient support may fit around employment, while residential rehab normally requires a period of leave.",
    keyPoints: [
      "Residential rehab usually means taking time away from work.",
      "Outpatient appointments may be arranged around working hours.",
      "Health and safety should take priority over maintaining a normal schedule.",
      "A gradual and planned return can be more sustainable than rushing back.",
    ],
    sections: [
      {
        heading: "Working during outpatient treatment",
        paragraphs: [
          "Outpatient programmes are designed around living at home, so work may continue if appointments can be scheduled and the person is well enough. Treatment still requires time, emotional energy and space to practise changes between sessions.",
          "Trying to hide every appointment or maintain an overloaded schedule can make engagement harder. Where possible, create protected time for treatment and recovery routines.",
        ],
      },
      {
        heading: "Why residential rehab requires leave",
        paragraphs: [
          "Residential alcohol rehab involves living at the centre and following a full timetable. Although limited work contact may sometimes be agreed, continuing an ordinary working week can pull attention away from treatment and maintain the same pressures that contributed to drinking.",
          "Ask the centre about phone and laptop policies before admission. These boundaries vary considerably.",
        ],
      },
      {
        heading: "Talking to an employer",
        paragraphs: [
          "How much to disclose is a personal and legal question shaped by the role, workplace policies and safety responsibilities. An employee may choose to say they need medical treatment without sharing every detail.",
          "Human resources, occupational health, a union representative or an employment adviser can help explain available leave and confidentiality arrangements. Safety-critical work may require specific medical guidance.",
        ],
      },
      {
        heading: "Planning financially for time away",
        paragraphs: [
          "Before residential treatment, consider sick pay, annual leave, household bills and any caring arrangements. A practical plan can reduce pressure during treatment and prevent an abrupt return to work for financial reasons.",
          "The rehab provider may be able to confirm admission dates and supply appropriate documentation, but it should not give employment-law advice beyond its expertise.",
        ],
      },
      {
        heading: "Returning to work after rehab",
        paragraphs: [
          "Work can restore routine and confidence, but it can also reintroduce stress, travel, social drinking and long hours. A phased return, regular therapy and clear boundaries may help.",
          "Include work situations in relapse-prevention planning: client events, after-work drinks, conflict, isolation, deadlines and the people to contact when pressure builds.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I answer work emails in residential rehab?",
        answer:
          "Policies vary. Some centres permit scheduled access, while others strongly limit work contact. Agree expectations with the provider and employer before admission.",
      },
      {
        question: "Do I have to tell my employer I am going to alcohol rehab?",
        answer:
          "Disclosure requirements depend on your circumstances and role. Seek workplace, union or legal guidance if you are unsure, particularly in safety-critical employment.",
      },
      {
        question: "Can outpatient rehab happen in the evening?",
        answer:
          "Some providers offer evening appointments or groups. Availability varies, so ask how the full programme fits around work rather than considering appointment time alone.",
      },
    ],
  },
  {
    slug: "signs-you-may-need-alcohol-rehab",
    title: "Signs You May Need Alcohol Rehab",
    seoTitle: "Signs You May Need Alcohol Rehab: When to Seek Help",
    description:
      "Understand signs that alcohol rehab or structured treatment may be needed, including loss of control, withdrawal, health effects and repeated attempts to stop.",
    category: "Understanding alcohol use",
    image: "/editorial/alcohol-at-home.jpg",
    alt: "A woman alone at home with alcohol nearby",
    readingTime: "8 min read",
    intro:
      "People do not need to reach a dramatic crisis before asking about alcohol rehab. The signs may appear gradually: drinking takes up more time, attempts to cut down do not last, relationships become strained or alcohol is needed to feel steady. An assessment can clarify what level of support may be appropriate.",
    keyPoints: [
      "Loss of control can matter even when work and family life still appear intact.",
      "Withdrawal symptoms require medical advice before stopping suddenly.",
      "Repeated unsuccessful attempts to change suggest more structure may help.",
      "Rehab is one option; assessment may also identify suitable community care.",
    ],
    sections: [
      {
        heading: "Alcohol is becoming harder to control",
        paragraphs: [
          "Warning signs include regularly drinking more than intended, spending significant time obtaining or recovering from alcohol, or finding that limits repeatedly shift. Thoughts about the next drink may begin to organise the day.",
          "Someone can experience these patterns while remaining employed and outwardly capable. Functioning does not cancel harm.",
        ],
      },
      {
        heading: "Physical dependence and withdrawal",
        paragraphs: [
          "Shaking, sweating, nausea, anxiety, disturbed sleep or drinking to relieve morning symptoms can indicate physical dependence. Severe alcohol withdrawal can be dangerous.",
          "If dependence is possible, seek medical advice before stopping suddenly. A GP, local alcohol service or appropriate treatment provider can assess whether supported withdrawal is needed.",
        ],
      },
      {
        heading: "Health, mood and relationships are changing",
        paragraphs: [
          "Alcohol may worsen sleep, blood pressure, digestion, memory, anxiety and low mood. Secrecy, arguments, missed commitments or withdrawing from other people can develop around drinking.",
          "These effects do not need to reach their worst possible point before treatment is justified. Earlier support may protect more of what matters.",
        ],
      },
      {
        heading: "Attempts to stop have not lasted",
        paragraphs: [
          "Many people make sincere efforts to cut down. Returning to drinking does not mean they lack motivation; it may mean that cravings, withdrawal, triggers or emotional needs require more support than willpower alone can provide.",
          "Structured alcohol rehabilitation creates time to understand what happens before drinking and build a plan for situations that repeatedly undermine change.",
        ],
      },
      {
        heading: "When residential rehab may be considered",
        paragraphs: [
          "Residential care may be useful when the home environment makes change difficult, alcohol is readily available, previous outpatient attempts have not been enough or physical and mental health needs require closer support.",
          "An assessment should compare options rather than assuming residential rehab is always necessary. The aim is the least restrictive level of care that is safe and likely to help.",
        ],
      },
    ],
    faq: [
      {
        question: "Do I need to drink every day to need rehab?",
        answer:
          "No. Frequency is only one factor. Loss of control, binge patterns, consequences, withdrawal and repeated failed attempts to change can all indicate a need for support.",
      },
      {
        question: "Can you need rehab while still working?",
        answer:
          "Yes. Employment does not rule out dependence or serious harm. Some people maintain responsibilities while alcohol increasingly affects health and relationships.",
      },
      {
        question: "What if I am not sure I want to stop completely?",
        answer:
          "An honest assessment can still be useful. A professional can discuss risk, goals and treatment options without requiring you to pretend certainty.",
      },
    ],
  },
  {
    slug: "family-support-during-alcohol-recovery",
    title: "Family Support During Recovery",
    seoTitle: "Family Support During Alcohol Recovery and Rehab",
    description:
      "Practical guidance for families supporting someone through alcohol rehab and recovery, including communication, boundaries, treatment involvement and self-care.",
    category: "For loved ones",
    image: "/editorial/family-support.jpg",
    alt: "A father and son sharing time together in a family kitchen",
    readingTime: "8 min read",
    intro:
      "Alcohol problems affect families as well as the person drinking. Loved ones may feel frightened, angry, exhausted or unsure whether helping is making things better. Family support can contribute to recovery, but it works best alongside clear boundaries and care for each person’s wellbeing.",
    keyPoints: [
      "Support does not mean hiding consequences or taking over responsibility.",
      "Calm, specific conversations are usually more useful than labels or ultimatums.",
      "Family involvement in rehab should happen with appropriate consent.",
      "Relatives deserve independent support for their own health and safety.",
    ],
    sections: [
      {
        heading: "Starting a conversation about alcohol",
        paragraphs: [
          "Choose a time when the person is not intoxicated and the situation is relatively calm. Describe specific changes you have noticed and how they affect you, rather than arguing over labels.",
          "You cannot control the response. The aim is to communicate concern clearly, offer a route to assessment and avoid getting pulled into proving every detail.",
        ],
      },
      {
        heading: "Supporting treatment without taking it over",
        paragraphs: [
          "Families can help research services, arrange transport, care for children or pets and listen after appointments. At the same time, recovery decisions and therapeutic work belong to the person receiving treatment.",
          "Doing everything on someone’s behalf can leave relatives depleted and prevent responsibility from shifting. Agree what help you can realistically offer.",
        ],
      },
      {
        heading: "Family involvement in alcohol rehab",
        paragraphs: [
          "Some alcohol rehab centres provide family education, joint sessions or facilitated conversations. These can explore communication, trust, boundaries and expectations for returning home.",
          "Confidentiality still applies. Providers should explain what can be shared and obtain appropriate consent, except where safeguarding duties require action.",
        ],
      },
      {
        heading: "Boundaries are part of support",
        paragraphs: [
          "A boundary describes what you will do to protect wellbeing; it is not a threat designed to control another person. Examples might concern money, alcohol in the home, childcare or communication when someone is intoxicated.",
          "Choose boundaries you can maintain safely. If there is violence, coercion or immediate danger, seek specialist help rather than attempting a difficult confrontation alone.",
        ],
      },
      {
        heading: "Looking after the family’s recovery",
        paragraphs: [
          "Relatives may remain anxious even when drinking stops. Trust often returns through consistent actions over time, not reassurance in one conversation.",
          "Individual counselling, family therapy and peer groups for relatives can provide a place to process anger, grief and uncertainty. Your support should not require abandoning your own needs.",
        ],
      },
    ],
    faq: [
      {
        question: "Can I arrange rehab for someone else?",
        answer:
          "You can research options and encourage assessment, but adults generally need to agree to treatment unless exceptional legal or emergency circumstances apply.",
      },
      {
        question: "Should family members attend therapy?",
        answer:
          "Family sessions can be useful when they are safe, purposeful and consented to. Relatives may also benefit from separate support.",
      },
      {
        question: "What should I do after a relapse?",
        answer:
          "Prioritise immediate safety, encourage prompt contact with treatment support and maintain agreed boundaries. A lapse can be reviewed without treating it as proof that recovery is impossible.",
      },
    ],
  },
  {
    slug: "aftercare-and-relapse-prevention",
    title: "Aftercare and Relapse Prevention",
    seoTitle: "Alcohol Rehab Aftercare and Relapse Prevention Guide",
    description:
      "Learn how alcohol rehab aftercare and relapse-prevention planning support recovery through therapy, peer connection, routines and early response to warning signs.",
    category: "Long-term recovery",
    image: "/editorial/active-recovery.jpg",
    alt: "Friends exercising outdoors as part of an active recovery routine",
    readingTime: "9 min read",
    intro:
      "Finishing alcohol rehab is a transition, not the end of recovery. Aftercare connects the structure of treatment with everyday life, where work, relationships, stress and access to alcohol return. A practical plan makes it easier to recognise warning signs and seek support early.",
    keyPoints: [
      "Aftercare should be discussed before the main rehab programme ends.",
      "Relapse prevention focuses on patterns and responses, not prediction or blame.",
      "Continuing therapy and peer support can reduce isolation.",
      "A lapse should prompt rapid review rather than hopelessness or secrecy.",
    ],
    sections: [
      {
        heading: "What alcohol rehab aftercare may include",
        paragraphs: [
          "Aftercare differs between providers. It may include weekly groups, individual counselling, telephone check-ins, alumni meetings, family sessions or links to local mutual-aid support.",
          "Ask how long it lasts, who delivers it and what happens if someone moves or cannot attend at the scheduled time. Vague promises of lifetime support need practical explanation.",
        ],
      },
      {
        heading: "Building a relapse-prevention plan",
        paragraphs: [
          "A relapse-prevention plan identifies personal triggers, early warning signs and specific actions. It should cover more than being offered a drink. Exhaustion, isolation, conflict, overconfidence and stopping helpful routines may all increase vulnerability.",
        ],
        bullets: [
          "People to contact before a situation becomes a crisis",
          "Ways to leave or change high-risk environments",
          "Appointments and meetings that provide regular accountability",
          "Plans for sleep, food, movement and unstructured time",
          "Steps to take after cravings, a lapse or missed support",
        ],
      },
      {
        heading: "Therapy and peer connection",
        paragraphs: [
          "Continuing therapy can help someone apply treatment insights to real work and relationship pressures. Peer support provides contact with people who understand the practical realities of maintaining change.",
          "There is no single group or recovery model that suits everyone. The useful option is one that feels safe enough to attend consistently and supports the person’s goals.",
        ],
      },
      {
        heading: "Creating a life that supports recovery",
        paragraphs: [
          "Recovery routines should be meaningful rather than punitive. Regular sleep, movement, food, hobbies, work boundaries and time with supportive people can reduce the conditions in which alcohol previously became the default response.",
          "Trying to transform every part of life immediately can become overwhelming. Small routines repeated reliably often provide a stronger foundation.",
        ],
      },
      {
        heading: "Responding to a lapse",
        paragraphs: [
          "A lapse can carry shame and fear, which may lead to secrecy and further drinking. Prompt contact with a therapist, sponsor, peer or treatment service can interrupt that pattern and identify what changed beforehand.",
          "Medical help may be needed, particularly after a return to heavy drinking or where withdrawal risk is present. A setback should be taken seriously without being treated as the erasure of all previous progress.",
        ],
      },
    ],
    faq: [
      {
        question: "How long should rehab aftercare last?",
        answer:
          "There is no universal duration. Support often steps down over months as stability develops, but it should respond to individual risk and need.",
      },
      {
        question: "Does relapse mean rehab failed?",
        answer:
          "No. It signals that support or the recovery plan needs review. Prompt action can prevent a lapse from becoming a sustained return to harmful drinking.",
      },
      {
        question: "What is the difference between aftercare and rehab?",
        answer:
          "Rehab is the main structured treatment programme. Aftercare is the continuing support used to apply and maintain recovery plans afterwards.",
      },
    ],
  },
];

export function getGuide(slug: string) {
  return guides.find((guide) => guide.slug === slug);
}
