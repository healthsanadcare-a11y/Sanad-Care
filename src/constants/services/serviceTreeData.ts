import type { PackId, ProcedureId } from "@/types/service";
import type { LocalizedArray, LocalizedText } from "@/types/service";

export type { LocalizedArray, LocalizedText } from "@/types/service";

export interface FAQ {
  q: string;
  a: string;
}

export interface LocalizedFAQs {
  en: FAQ[];
  fr: FAQ[];
  ar: FAQ[];
}

export interface ServiceTreeItem {
  slug: string;
  category: "pillar" | "service" | "condition";
  shortTitle: LocalizedText;
  image?: string;
  imageAlt?: LocalizedText;
  /**
   * Catalogue procedures that make up this service. An empty array is
   * meaningful: the cost depends on hours, not on a procedure, so the page
   * quotes on assessment instead of showing a number.
   */
  procedures: ProcedureId[];
  /**
   * Monthly plans available for this service. Empty means the service is sold
   * per visit only; the card's "monthly plan available" chip is derived from
   * this list.
   */
  packs: PackId[];
  title: LocalizedText;
  subtitle: LocalizedText;
  metaTitle: LocalizedText;
  metaDescription: LocalizedText;
  keywords: LocalizedArray;
  /** Marrakech areas where this service is most requested. */
  areas: LocalizedArray;
  description: LocalizedText;
  highlights: LocalizedArray;
  faqs: LocalizedFAQs;
}

export const SERVICE_TREE: Record<string, ServiceTreeItem> = {
  "vitamin-therapy-marrakech": {
    slug: "vitamin-therapy-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Medina",
        "Kasbah",
        "Palmeraie",
        "Agdal",
        "Prestigia",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Médina",
        "Kasbah",
        "Palmeraie",
        "Agdal",
        "Prestigia",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "المدينة العتيقة",
        "القصبة",
        "النخيل",
        "أكدال",
        "برستيجيا",
        "أملاكيس",
        "المعادن",
        "طريق أوريكا",
      ],
    },
    packs: [],
    shortTitle: { en: "Sanad Care IV", fr: "Sanad Care IV", ar: "Sanad Care IV" },
    procedures: ["iv-infusion"],
    category: "service",
    title: {
      en: "Sanad Care IV: vitamin infusions at home or hotel in Marrakech, on prescription",
      fr: "Sanad Care IV : la vitaminothérapie encadrée par un médecin",
      ar: "محاليل الفيتامينات في بيتك أو فندقك بمراكش، بوصفة طبية",
    },
    subtitle: {
      en: "The doctor prescribes the right infusion; a qualified nurse stays with you from start to finish — at home, at your hotel or riad.",
      fr: "Le médecin prescrit la perfusion adaptée et un infirmier qualifié reste auprès de vous du début à la fin — à domicile, à l'hôtel ou au riad.",
      ar: "الطبيب يصف لك المحلول المناسب، ويركّبه ممرض مؤهل يبقى بجانبك من البداية إلى النهاية، في المنزل أو الفندق أو الرياض.",
    },
    metaTitle: {
      en: "IV Vitamin Therapy at Home in Marrakech | Sanad Care IV",
      fr: "Vitaminothérapie IV à Marrakech sur prescription | Sanad Care",
      ar: "العلاج بالفيتامينات في مراكش بوصفة طبية | Sanad Care IV",
    },
    metaDescription: {
      en: "IV vitamin and hydration infusions in Marrakech: prescribed by a doctor, given by a qualified nurse who stays with you until the end. At home, hotel or riad.",
      fr: "Perfusions de vitamines et de réhydratation à Marrakech, prescrites par un médecin et réalisées par un infirmier qualifié, à domicile, à l'hôtel ou au riad.",
      ar: "محاليل الفيتامينات والترطيب بالتسريب الوريدي في مراكش، يصفها الطبيب ويركّبها ممرض مؤهل ويبقى معك حتى نهاية الجلسة، في المنزل أو الفندق أو الرياض.",
    },
    keywords: {
      en: [
        "vitamin IV Marrakech",
        "IV therapy Marrakech",
        "vitamin infusion at home Marrakech",
        "hydration drip Marrakech",
        "Sanad Care IV",
      ],
      fr: [
        "vitaminothérapie Marrakech",
        "perfusion de vitamines à domicile Marrakech",
        "perfusion IV Marrakech",
        "réhydratation à domicile Marrakech",
        "Sanad Care IV",
      ],
      ar: [
        "العلاج بالفيتامينات مراكش",
        "محاليل الفيتامينات في المنزل مراكش",
        "محلول وريدي بوصفة طبية",
        "تركيب محاليل في الفندق مراكش",
        "Sanad Care IV",
      ],
    },
    description: {
      en: "A Sanad Care service for vitamin and hydration infusions in Marrakech. Every session starts with the doctor's assessment: he decides whether an infusion is right for you and which one; the nurse follows the prescription and monitors you throughout.",
      fr: "Une prestation Sanad Care pour les perfusions de vitamines et de réhydratation à Marrakech. Chaque séance commence par l'avis du médecin : il décide si la perfusion vous convient et laquelle ; l'infirmier exécute la prescription et vous surveille pendant toute la séance.",
      ar: "خدمة من سند كير لتركيب محاليل الفيتامينات والترطيب بالتسريب الوريدي في مراكش. كل جلسة تبدأ برأي الطبيب: هو من يقرر إن كان المحلول مناسباً لك وأيّ محلول يُستعمل، والممرض ينفّذ الوصفة ويراقبك طوال الجلسة.",
    },
    highlights: {
      en: [
        "You write to us on WhatsApp and we reply in under 30 minutes.",
        "Once the appointment is confirmed, the partner doctor calls you and decides whether the session is right for you. No session without his approval.",
        "The nurse arrives with the prescribed infusion and single-use equipment.",
        "The nurse places the infusion and stays with you until it ends, monitoring you throughout. Duration: 45 minutes to 1 hour.",
        "The doctor decides: the infusion is chosen based on his assessment.",
        "A qualified nurse stays by your side, from placing the line to removing it.",
      ],
      fr: [
        "Vous nous écrivez sur WhatsApp et nous répondons en moins de 30 minutes.",
        "Une fois le rendez-vous confirmé, le médecin partenaire vous appelle et décide si la séance vous convient. Pas de séance sans son accord.",
        "L'infirmier arrive avec le produit prescrit et du matériel à usage unique.",
        "L'infirmier pose la perfusion et reste avec vous jusqu'à la fin, en suivant votre état tout au long de la séance. Durée : de 45 minutes à 1 heure.",
        "C'est le médecin qui décide : la perfusion est choisie selon son évaluation.",
        "Un infirmier qualifié à vos côtés, de la pose de la perfusion à son retrait.",
      ],
      ar: [
        "تراسلنا على واتساب، ونرد في أقل من 30 دقيقة.",
        "بعد تأكيد الموعد، يتصل بك الطبيب الشريك ويقرر إن كانت الجلسة مناسبة لك. لا توجد جلسة دون موافقته.",
        "الممرض يصل ومعه المحلول الموصوف ومعدات للاستعمال الواحد.",
        "الممرض يركّب المحلول ويبقى معك حتى نهايته، ويتابع حالتك طوال الجلسة. المدة: من 45 دقيقة إلى ساعة.",
        "القرار للطبيب: المحلول يُختار لك بعد تقييمه.",
        "ممرض مؤهل بجانبك، من تركيب القسطرة إلى نزعها.",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need a prescription?",
          a: "Yes. After the appointment is confirmed, the partner doctor calls you and decides whether the infusion is right for you. If you have a prescription from your own doctor, send it to us.",
        },
        {
          q: "Is the session suitable for everyone?",
          a: "No. Some medical conditions don't allow it, which is why the doctor assesses each situation individually.",
        },
        {
          q: "How long does a session last?",
          a: "From 45 minutes to 1 hour, and the nurse stays present the whole time.",
        },
        {
          q: "How much does it cost?",
          a: "It depends on the prescribed infusion and the place of the session; we confirm it in writing before the session.",
        },
        {
          q: "Do you come to hotels?",
          a: "Yes, to hotels and riads in Marrakech.",
        },
        {
          q: "When can you come?",
          a: "We set the appointment with you after the doctor's assessment, often the same day or the next day.",
        },
      ],
      fr: [
        {
          q: "Faut-il une ordonnance ?",
          a: "Oui. Une fois le rendez-vous confirmé, le médecin partenaire vous appelle et décide si la perfusion vous convient. Si vous avez une ordonnance de votre médecin, envoyez-la nous.",
        },
        {
          q: "La séance convient-elle à tout le monde ?",
          a: "Non. Certaines situations médicales ne le permettent pas ; c'est pourquoi le médecin évalue chaque cas individuellement.",
        },
        {
          q: "Combien de temps dure une séance ?",
          a: "De 45 minutes à 1 heure, et l'infirmier reste présent tout au long.",
        },
        {
          q: "Quel est le tarif ?",
          a: "Il dépend de la perfusion prescrite et du lieu de la séance ; il vous est confirmé par écrit avant la séance.",
        },
        {
          q: "Venez-vous à l'hôtel ?",
          a: "Oui, dans les hôtels et riads de Marrakech.",
        },
        {
          q: "Quand venez-vous ?",
          a: "Nous fixons le rendez-vous avec vous après l'avis du médecin, souvent le jour même ou le lendemain.",
        },
      ],
      ar: [
        {
          q: "هل أحتاج وصفة طبية؟",
          a: "نعم. بعد تأكيد الموعد، يتصل بك الطبيب الشريك ويقرر إن كان المحلول مناسباً لك. وإن كانت لديك وصفة من طبيبك، أرسلها لنا.",
        },
        {
          q: "هل تصلح الجلسة للجميع؟",
          a: "لا. بعض الحالات الصحية لا تسمح بها، ولهذا الطبيب يقيّم كل حالة على حدة.",
        },
        {
          q: "كم تدوم الجلسة؟",
          a: "من 45 دقيقة إلى ساعة، والممرض حاضر طوال الوقت.",
        },
        {
          q: "كم التعرفة؟",
          a: "حسب المحلول الموصوف ومكان الجلسة، نؤكدها لك كتابياً قبل الجلسة.",
        },
        {
          q: "هل تأتون إلى الفندق؟",
          a: "نعم، إلى الفنادق والرياضات في مراكش.",
        },
        {
          q: "متى تأتون؟",
          a: "نحدد معك الموعد بعد رأي الطبيب، وغالباً في نفس اليوم أو اليوم الموالي.",
        },
      ],
    },
  },
  "elderly-care-marrakech": {
    slug: "elderly-care-marrakech",
    areas: {
      en: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Targa",
        "Route de l'Ourika",
        "Amelkis",
        "Prestigia",
        "Gueliz",
        "Semlalia",
      ],
      fr: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Targa",
        "Route de l'Ourika",
        "Amelkis",
        "Prestigia",
        "Guéliz",
        "Semlalia",
      ],
      ar: [
        "الهيفرناج",
        "النخيل",
        "أكدال",
        "تاركة",
        "طريق أوريكا",
        "أملاكيس",
        "برستيجيا",
        "جليز",
        "السملالية",
      ],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Elderly care", fr: "Soins aux aînés", ar: "رعاية كبار السن" },
    procedures: [],
    category: "service",
    title: {
      en: "Elderly & Senior Care at Home in Marrakech",
      fr: "Aide et Soins aux Personnes Âgées à Domicile",
      ar: "رعاية كبار السن في المنزل بمراكش",
    },
    subtitle: {
      en: "Caregiving, Medication Supervision, and Mobility Assistance",
      fr: "Accompagnement, suivi médical et aide à la mobilité pour seniors",
      ar: "إشراف على الأدوية، مساعدة في الحركة والنظافة، ومتابعة منتظمة للمسنين",
    },
    metaTitle: {
      en: "Elderly Care Marrakech | Senior Home Care Support",
      fr: "Aide Personnes Âgées Marrakech | Garde Malade Senior",
      ar: "رعاية مسنين مراكش | خدمة رعاية كبار السن بالمنزل",
    },
    metaDescription: {
      en: "Home care for seniors in Marrakech. Qualified nurses and caregivers for medication management, hygiene, mobility support, and regular monitoring.",
      fr: "Accompagnement des seniors à domicile à Marrakech. Infirmiers qualifiés pour l'aide à l'hygiène, la prise des médicaments, la sécurité et la mobilité.",
      ar: "رعاية منزلية لكبار السن في مراكش. ممرضون مؤهلون ومقدمو رعاية للإشراف على الأدوية، النظافة الشخصية، المساعدة الحركية، والمتابعة المنتظمة.",
    },
    keywords: {
      en: [
        "elderly care Marrakech",
        "senior care Marrakech",
        "caregiver Marrakech",
        "elderly care at home Marrakech",
      ],
      fr: [
        "aide personnes âgées Marrakech",
        "aide à domicile senior Marrakech",
        "garde malade senior Marrakech",
        "assistance personnes âgées",
      ],
      ar: [
        "رعاية كبار السن مراكش",
        "مرافق مسنين في مراكش",
        "ممرض رعاية كبار السن بالمنزل",
        "مساعدة المسنين في المنزل بمراكش",
      ],
    },
    description: {
      en: "Enable your elderly loved ones to maintain their independence in the comfort of their home. Sanad Care offers structured senior support including vitals tracking, medication organization, reducing the risk of falls, personal hygiene assistance, and warm companionship.",
      fr: "Permettez à vos parents âgés de vieillir sereinement chez eux. Sanad Care propose un soutien structuré : gestion du pilulier, aide à la toilette, réduction du risque de chute, surveillance de l'alimentation et présence rassurante.",
      ar: "ساعد والديك وكبار السن في عائلتك على العيش بسلام وراحة في منزلهم. يقدم سند كير رعاية كبار سن منظمة تشمل: تنظيم الأدوية، تقليل خطر السقوط، المساعدة في النظافة الشخصية والمرافقة اليومية.",
    },
    highlights: {
      en: [
        "Medication preparation and adherence verification",
        "Gentle assistance with bathing, dressing, and hygiene",
        "Safe transfer and mobility support to reduce the risk of falls",
        "Written summary every week for the family and the doctor",
      ],
      fr: [
        "Préparation du pilulier et vérification de la prise des médicaments",
        "Aide douce à la toilette quotidienne et à l'habillage",
        "Aide aux transferts et déplacements pour réduire le risque de chute",
        "Synthèse écrite chaque semaine pour la famille et le médecin",
      ],
      ar: [
        "تحضير الأدوية والتأكد من تناولها في مواعيدها",
        "مساعدة لطيفة ومحترمة في الاستحمام، النظافة والملابس",
        "مساعدة في الحركة والتنقل لتقليل خطر السقوط",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do you offer continuous care for elderly patients?",
          a: "Yes, we can arrange continuous supervision, day and night, for seniors who cannot be left alone.",
        },
      ],
      fr: [
        {
          q: "Proposez-vous une garde continue pour les personnes âgées ?",
          a: "Oui, nous pouvons organiser une présence continue en relais (jour et nuit) pour les aînés en perte d'autonomie.",
        },
      ],
      ar: [
        {
          q: "هل توفرون رعاية كبار السن على مدار الساعة؟",
          a: "نعم، يمكننا ترتيب رعاية ومراقبة مستمرة على مدار الساعة للمسنين الذين يحتاجون إلى رعاية دائمة.",
        },
      ],
    },
  },

  "alzheimers-care-marrakech": {
    slug: "alzheimers-care-marrakech",
    areas: {
      en: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Route de l'Ourika",
        "Amelkis",
        "Targa",
        "Bab Atlas",
        "Gueliz",
      ],
      fr: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Route de l'Ourika",
        "Amelkis",
        "Targa",
        "Bab Atlas",
        "Guéliz",
      ],
      ar: ["الهيفرناج", "النخيل", "أكدال", "طريق أوريكا", "أملاكيس", "تاركة", "باب أطلس", "جليز"],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Alzheimer's care", fr: "Alzheimer", ar: "رعاية الزهايمر" },
    procedures: [],
    category: "service",
    title: {
      en: "Alzheimer's & Dementia Care at Home",
      fr: "Accompagnement Alzheimer & Démence à Domicile",
      ar: "رعاية مرضى الزهايمر والخرف في المنزل بمراكش",
    },
    subtitle: {
      en: "Memory Care, Safety Supervision, and Gentle Daily Routines",
      fr: "Prise en charge spécialisée, repères et sécurité à domicile pour patients Alzheimer",
      ar: "رعاية ذاكرة، إشراف على سلامة المريض، وروتين يومي هادئ",
    },
    metaTitle: {
      en: "Alzheimer's Care Marrakech | Home Dementia Caregiver",
      fr: "Accompagnement Alzheimer Marrakech | Démence à Domicile",
      ar: "رعاية زهايمر منزلية مراكش | مرافق مرضى الخرف",
    },
    metaDescription: {
      en: "Home care for Alzheimer's and dementia patients in Marrakech. Patient caregivers ensuring safety, memory stimulation, and family respite.",
      fr: "Soins Alzheimer à domicile à Marrakech. Infirmiers formés pour assurer la sécurité, la stimulation cognitive et le répit des proches.",
      ar: "رعاية منزلية لمرضى الزهايمر والخرف في مراكش. ممرضون مؤهلون ومقدمو رعاية للحفاظ على سلامة المريض وتنشيط الذاكرة.",
    },
    keywords: {
      en: [
        "Alzheimer care Marrakech",
        "dementia care Marrakech",
        "home care for Alzheimer patients Marrakech",
        "dementia caregiver Marrakech",
      ],
      fr: [
        "accompagnement Alzheimer Marrakech",
        "démence care Marrakech",
        "garde malade alzheimer Marrakech",
        "aide alzheimer à domicile",
      ],
      ar: [
        "رعاية مرضى الزهايمر مراكش",
        "مرافق مريض زهايمر بالمنزل",
        "رعاية الخرف المنزلية بمراكش",
        "مساعدة مرضى الزهايمر بالمنزل",
      ],
    },
    description: {
      en: "Caring for a family member with Alzheimer's is emotionally and physically exhausting. Our specialized caregivers and nurses provide a safe environment to prevent wandering, maintain structured daily routines, offer gentle cognitive stimulation, and give families essential respite.",
      fr: "Accompagner un proche atteint d'Alzheimer requiert patience et expertise. Nos intervenants forment un cadre rassurant pour éviter la désorientation, stimuler les fonctions cognitives et alléger la charge mentale des aidants familiaux.",
      ar: "تتطلب رعاية مريض الزهايمر أو الخرف صبراً وخبرة خاصة. يقدم مقدمو الرعاية لدينا بيئة آمنة تحدّ من خطر ضياع المريض، مع روتين يومي واضح ونشاطات محفزة للذاكرة حسب توصيات الطبيب.",
    },
    highlights: {
      en: [
        "Continuous prevention of wandering and safety hazards",
        "Structured routines to reduce agitation and anxiety",
        "Cognitive exercises and memory reinforcement support",
        "Respite care options for family members",
      ],
      fr: [
        "Sécurisation du domicile et prévention des fugues",
        "Mise en place de rituels quotidiens pour diminuer l'anxiété",
        "Activités stimulantes douces adaptées au stade de la maladie",
        "Relais pour permettre aux proches de souffler",
      ],
      ar: [
        "تأمين المنزل المستمر ومنع خروج المريض بمفرده",
        "تنظيم روتين يومي يقلل من القلق والاضطرابات السلوكية",
        "تمارين إدراكية لطيفة وتنشيط مستمر للذاكرة",
        "خيارات رعاية مؤقتة لإراحة أفراد العائلة ومساعدتهم",
      ],
    },
    faqs: {
      en: [
        {
          q: "How do your caregivers manage agitation?",
          a: "Our staff is trained in non-verbal de-escalation techniques, validation therapy, and redirecting focus to calm anxious patients.",
        },
      ],
      fr: [
        {
          q: "Comment vos équipes gèrent-elles l'agitation ?",
          a: "Nos infirmiers utilisent des méthodes de diversion douce, de validation émotionnelle et d'apaisement par le ton et l'environnement.",
        },
      ],
      ar: [
        {
          q: "كيف يتعامل مقدمو الرعاية مع عصبية مريض الزهايمر؟",
          a: "يتم تدريب موظفينا على تقنيات التهدئة غير اللفظية، تفهم مشاعر المريض، وتوجيه انتباهه إلى أنشطة مهدئة أخرى.",
        },
      ],
    },
  },
  "cancer-care-marrakech": {
    slug: "cancer-care-marrakech",
    areas: {
      en: [
        "Agdal",
        "Hivernage",
        "Gueliz",
        "Targa",
        "Massira",
        "Palmeraie",
        "Amerchich",
        "Semlalia",
      ],
      fr: [
        "Agdal",
        "Hivernage",
        "Guéliz",
        "Targa",
        "Massira",
        "Palmeraie",
        "Amerchich",
        "Semlalia",
      ],
      ar: ["أكدال", "الهيفرناج", "جليز", "تاركة", "المسيرة", "النخيل", "أمرشيش", "السملالية"],
    },
    packs: [],
    shortTitle: { en: "Cancer support", fr: "Soins oncologiques", ar: "دعم مرضى السرطان" },
    procedures: ["iv-infusion", "standard-nursing-visit"],
    category: "condition",
    title: {
      en: "Cancer Home Care & Nursing Support",
      fr: "Soins en Oncologie et Cancer à Domicile",
      ar: "رعاية مرضى السرطان في المنزل بمراكش",
    },
    subtitle: {
      en: "Post-Chemotherapy Monitoring, Pain Relief, and Supportive Care",
      fr: "Suivi post-chimiothérapie, soulagement des effets secondaires et soutien",
      ar: "متابعة ما بعد العلاج الكيميائي، تخفيف الآلام، والدعم الصحي الشامل",
    },
    metaTitle: {
      en: "Cancer Home Care Marrakech | Oncology Nursing Support",
      fr: "Soins Cancer à Domicile Marrakech | Accompagnement Oncologie",
      ar: "رعاية مرضى السرطان مراكش | تمريض منزلي لمرضى الأورام",
    },
    metaDescription: {
      en: "Cancer support care at home in Marrakech. Oncology nursing, chemotherapy side effects management, pain relief, and emotional support.",
      fr: "Soins d'accompagnement du cancer à domicile à Marrakech. Suivi post-chimio, gestion de la douleur et écoute par des infirmiers qualifiés.",
      ar: "رعاية منزلية لدعم مرضى السرطان في مراكش. تمريض الأورام، إدارة الأعراض الجانبية للعلاج الكيميائي، وتخفيف الآلام بالمنزل.",
    },
    keywords: {
      en: [
        "Cancer Home Care Marrakech",
        "oncology nurse Marrakech",
        "post chemotherapy home care",
        "palliative cancer care Marrakech",
      ],
      fr: [
        "soins cancer Marrakech",
        "infirmier oncologie Marrakech",
        "suivi post chimiothérapie domicile",
        "soins de support cancer Marrakech",
      ],
      ar: [
        "رعاية مرضى السرطان مراكش",
        "تمريض الأورام بالمنزل بمراكش",
        "متابعة ما بعد العلاج الكيميائي في المنزل",
        "تخفيف آلام السرطان بالمنزل",
      ],
    },
    description: {
      en: "Undergoing cancer treatment is a challenging journey. Our home nurses assist patients with post-chemotherapy side effects, hydration drips, medication management, pain control, and psychological support.",
      fr: "Faire face au cancer demande un accompagnement attentionné. Nos infirmiers prennent en charge la gestion des effets secondaires des traitements, le soulagement de la douleur et le suivi des constantes.",
      ar: "يتطلب علاج السرطان رعاية متخصصة. يقدم ممرضونا المؤهلون المتابعة الطبية بعد جلسات العلاج الكيميائي، تركيب محاليل الترطيب بوصفة طبية، وتخفيف الآلام، ومتابعة العلامات الحيوية.",
    },
    highlights: {
      en: [
        "Medication management as prescribed by your doctor",
        "Nausea, vomiting, and hydration management with IV drips, on prescription",
        "Monitoring of prescribed pain relief",
        "Emotional support and active listening for patients",
      ],
      fr: [
        "Gestion des médicaments selon l'ordonnance de votre médecin",
        "Gestion des nausées et réhydratation par perfusion, sur prescription",
        "Surveillance de la douleur selon l'ordonnance",
        "Soutien psychologique et écoute attentive de la personne",
      ],
      ar: [
        "إدارة الأدوية حسب الوصفة الطبية",
        "إدارة الغثيان والقيء وتركيب محاليل الترطيب بوصفة طبية",
        "متابعة تسكين الألم حسب الوصفة الطبية",
        "دعم معنوي ونفسي والاستماع لمتطلبات المريض والمقربين منه",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can you help after a chemotherapy session?",
          a: "Yes. We monitor for post-chemotherapy side effects, manage hydration, and record symptoms to share with your treating doctor.",
        },
      ],
      fr: [
        {
          q: "Pouvez-vous intervenir après une séance de chimiothérapie ?",
          a: "Oui. Nous surveillons les effets secondaires, gérons la réhydratation et transmettons les symptômes à votre médecin traitant.",
        },
      ],
      ar: [
        {
          q: "هل يمكنكم المتابعة بعد جلسة العلاج الكيميائي؟",
          a: "نعم. نراقب الأعراض الجانبية، ونوفر الترطيب الوريدي، وننقل الأعراض إلى طبيبك المعالج.",
        },
      ],
    },
  },

  "stroke-rehabilitation-marrakech": {
    slug: "stroke-rehabilitation-marrakech",
    areas: {
      en: [
        "Agdal",
        "Targa",
        "Massira",
        "Gueliz",
        "Hivernage",
        "Daoudiate",
        "Amerchich",
        "Route de l'Ourika",
      ],
      fr: [
        "Agdal",
        "Targa",
        "Massira",
        "Guéliz",
        "Hivernage",
        "Daoudiate",
        "Amerchich",
        "Route de l'Ourika",
      ],
      ar: ["أكدال", "تاركة", "المسيرة", "جليز", "الهيفرناج", "الداوديات", "أمرشيش", "طريق أوريكا"],
    },
    packs: [],
    shortTitle: { en: "Stroke recovery", fr: "Après-AVC", ar: "التعافي بعد السكتة الدماغية" },
    procedures: ["standard-nursing-visit", "cardio-monitoring"],
    category: "condition",
    title: {
      en: "Stroke Recovery & Rehabilitation Support",
      fr: "Réadaptation et Suivi Post-AVC à Domicile",
      ar: "التعافي وإعادة التأهيل بعد السكتة الدماغية بالمنزل",
    },
    subtitle: {
      en: "Nursing Monitoring, Mobility Recovery, and Complication Prevention",
      fr: "Surveillance clinique post-AVC, prévention des récidives et mobilisation",
      ar: "متابعة طبية بعد السكتة الدماغية، الوقاية من المضاعفات، وتسهيل الحركة",
    },
    metaTitle: {
      en: "Stroke Rehabilitation Marrakech | Stroke Recovery Care",
      fr: "Rééducation Post-AVC Marrakech | Suivi AVC Domicile",
      ar: "تأهيل السكتة الدماغية مراكش | رعاية السكتة الدماغية بالمنزل",
    },
    metaDescription: {
      en: "Stroke recovery care at home in Marrakech. Qualified nurses and physiotherapists assisting with mobility, speech exercise support, and vital monitoring.",
      fr: "Accompagnement post-AVC à domicile à Marrakech. Surveillance clinique, rééducation physique et aide à la reprise d'autonomie par nos équipes.",
      ar: "رعاية تأهيلية بعد السكتة الدماغية بالمنزل في مراكش. يشارك ممرضونا وأخصائيو الترويض في استعادة الحركة ومتابعة الحالة.",
    },
    keywords: {
      en: [
        "Stroke Rehabilitation Marrakech",
        "stroke recovery at home Marrakech",
        "post stroke nurse Marrakech",
        "hemiplegia home care",
      ],
      fr: [
        "rééducation AVC Marrakech",
        "soins post AVC à domicile",
        "réadaptation hémiplégie domicile",
        "surveillance récidive AVC",
      ],
      ar: [
        "تأهيل السكتة الدماغية مراكش",
        "التعافي من السكتة الدماغية بالمنزل",
        "ممرض لمريض السكتة بمراكش",
        "علاج الشلل النصفي بالمنزل",
      ],
    },
    description: {
      en: "Recovering from a stroke requires a multidisciplinary effort and close medical supervision. We provide nursing monitoring to watch for recurrences, manage anticoagulant treatments, assist with daily transfers, and coordinate with home physiotherapists to restore motor functions.",
      fr: "La récupération après un accident vasculaire cérébral (AVC) demande une surveillance régulière. Nos équipes assurent la surveillance de la tension, la gestion des traitements anticoagulants, l'aide aux transferts et coordonnent la kinésithérapie.",
      ar: "يتطلب التعافي بعد السكتة الدماغية رعاية دقيقة ومستمرة. يوفر ممرضونا مراقبة ضغط الدم والنبض، وتنظيم مضادات التخثر، ومتابعة الحالة.",
    },
    highlights: {
      en: [
        "Strict tracking of blood pressure and cardiovascular indicators",
        "Anticoagulant treatment tracking and compliance checking",
        "Safe patient transfers and mobility exercises to prevent stiffness",
        "Coordination with speech therapists and physiotherapists",
      ],
      fr: [
        "Contrôle strict de la tension artérielle pour prévenir les récidives",
        "Suivi des traitements anticoagulants et des dosages (INR)",
        "Mobilisation sécurisée pour stimuler la motricité et éviter la raideur",
        "Liaison étroite avec les kinésithérapeutes et orthophonistes",
      ],
      ar: [
        "مراقبة صارمة لضغط الدم ومؤشرات القلب لتقليل خطر تكرار السكتة",
        "تتبع مضادات التخثر وتحاليل تخثر الدم",
        "مساعدة حركية آمنة لمنع تيبس العضلات والمفاصل",
        "تنسيق مستمر مع أخصائيي الترويض الطبي والنطق",
      ],
    },
    faqs: {
      en: [
        {
          q: "How does Sanad Care support post-stroke mobility?",
          a: "Our nurses assist with daily positioning and walking practice, and we can schedule a home physiotherapist for motor rehabilitation.",
        },
      ],
      fr: [
        {
          q: "Comment aidez-vous à la reprise de la marche post-AVC ?",
          a: "Nos infirmiers aident aux mobilisations quotidiennes et nous pouvons programmer des séances régulières avec un kinésithérapeute partenaire à domicile.",
        },
      ],
      ar: [
        {
          q: "كيف يساعد سند كير في تحسين حركة مريض السكتة الدماغية؟",
          a: "يساعد ممرضونا في المشي والحركة اليومية الآمنة، ويمكننا جدولة مروّض طبي منزلي لبرنامج حركي.",
        },
      ],
    },
  },

  "parkinson-care-marrakech": {
    slug: "parkinson-care-marrakech",
    areas: {
      en: ["Hivernage", "Agdal", "Palmeraie", "Gueliz", "Targa", "Route de l'Ourika", "Semlalia"],
      fr: ["Hivernage", "Agdal", "Palmeraie", "Guéliz", "Targa", "Route de l'Ourika", "Semlalia"],
      ar: ["الهيفرناج", "أكدال", "النخيل", "جليز", "تاركة", "طريق أوريكا", "السملالية"],
    },
    packs: [],
    shortTitle: { en: "Parkinson's care", fr: "Parkinson", ar: "رعاية باركنسون" },
    procedures: ["standard-nursing-visit"],
    category: "condition",
    title: {
      en: "Parkinson's Disease Home Care in Marrakech",
      fr: "Suivi de la Maladie de Parkinson à Domicile",
      ar: "رعاية مرضى الباركنسون (الشلل الرعاش) بالمنزل",
    },
    subtitle: {
      en: "Medication Timing, Mobility Support, and Daily Assistance",
      fr: "Respect horaire des traitements, aide à la marche et autonomie",
      ar: "تنظيم مواعيد الأدوية الدقيقة، دعم الحركة والمشية، ومساعدات الحياة اليومية",
    },
    metaTitle: {
      en: "Parkinson's Care Marrakech | Parkinson Home Nursing",
      fr: "Suivi Parkinson Marrakech | Aide Parkinson Domicile",
      ar: "رعاية باركنسون مراكش | تمريض منزلي للشلل الرعاش",
    },
    metaDescription: {
      en: "Parkinson's disease home care in Marrakech. Qualified nurses help keep strict medication schedules, with mobility support and safety checks.",
      fr: "Prise en charge de la maladie de Parkinson à domicile à Marrakech. Respect rigoureux des heures de traitement, aide à la marche et sécurité.",
      ar: "رعاية منزلية لمرضى الباركنسون في مراكش. ممرضون مؤهلون يساعدون في الالتزام بمواعيد الأدوية والمساعدة الحركية لتقليل خطر السقوط.",
    },
    keywords: {
      en: [
        "Parkinson Care Marrakech",
        "home nurse Parkinson disease Marrakech",
        "mobility support Parkinson",
        "medication timing Parkinson",
      ],
      fr: [
        "suivi Parkinson Marrakech",
        "aide Parkinson à domicile",
        "infirmier maladie Parkinson Marrakech",
        "garde malade parkinsonien",
      ],
      ar: [
        "رعاية باركنسون مراكش",
        "ممرض منزلي للشلل الرعاش",
        "تنظيم أدوية باركنسون بالمنزل",
        "مساعدة الحركة لمرضى الباركنسون",
      ],
    },
    description: {
      en: "Parkinson's management requires highly strict medication timing to control tremors and rigidity. Our nurses help maintain this schedule, assist patients during 'off' periods, support safe walking to reduce the risk of falls, and encourage exercises to preserve motor skills.",
      fr: "La gestion de la maladie de Parkinson repose sur une prise médicamenteuse à heures très précises. Nos infirmiers veillent au respect de ce rythme, soutiennent le patient lors des phases de blocage et sécurisent les déplacements.",
      ar: "تعتمد السيطرة على أعراض الباركنسون على تناول الأدوية في مواعيد دقيقة للغاية لمنع التصلب والارتعاش. يساعد ممرضونا في ضبط المنبهات الدوائية ومساعدة الحركة.",
    },
    highlights: {
      en: [
        "Strict administration of treatments (Levodopa/dopamine agonists) on time",
        "Assistance with balance, transfers, and safety during walking",
        "Facilitation of fine motor skill exercises",
        "Nutritional monitoring to manage swallowing difficulties",
      ],
      fr: [
        "Administration rigoureuse des traitements (Lévodopa) à heures fixes",
        "Aide aux transferts et à la marche pour réduire le risque de chute",
        "Stimulation de la motricité fine et des exercices d'étirement",
        "Surveillance de l'alimentation face aux risques de fausse route",
      ],
      ar: [
        "إعطاء الأدوية بدقة متناهية وفي مواعيدها الثابتة (مثل ليفودوبا)",
        "مساعدة التوازن والحركة أثناء المشي لتقليل خطر السقوط",
        "تشجيع المريض على القيام بتمارين حركية خفيفة",
        "مراقبة البلع والتغذية لتفادي الاختناق وصعوبة البلع",
      ],
    },
    faqs: {
      en: [
        {
          q: "Why is medication timing so critical for Parkinson's?",
          a: "Taking medication late can cause a sudden return of rigidity and tremors (the 'off' effect), making movements extremely difficult.",
        },
      ],
      fr: [
        {
          q: "Pourquoi l'heure des médicaments est-elle si importante ?",
          a: "Un retard dans la prise peut provoquer un retour soudain des blocages et des tremblements (effet 'off'), rendant tout mouvement impossible.",
        },
      ],
      ar: [
        {
          q: "لماذا تعد مواعيد الأدوية مهمة جداً لمريض الباركنسون؟",
          a: "لأن أي تأخير في تناول الدواء قد يؤدي إلى عودة التصلب والارتعاش بشكل مفاجئ (تأثير 'off')، مما يعيق حركة المريض تماماً.",
        },
      ],
    },
  },
  "dementia-care-marrakech": {
    slug: "dementia-care-marrakech",
    areas: {
      en: ["Palmeraie", "Hivernage", "Agdal", "Route de l'Ourika", "Amelkis", "Targa", "Bab Atlas"],
      fr: ["Palmeraie", "Hivernage", "Agdal", "Route de l'Ourika", "Amelkis", "Targa", "Bab Atlas"],
      ar: ["النخيل", "الهيفرناج", "أكدال", "طريق أوريكا", "أملاكيس", "تاركة", "باب أطلس"],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Dementia care", fr: "Démence", ar: "رعاية الخرف" },
    procedures: [],
    category: "condition",
    title: {
      en: "Dementia Home Care Services in Marrakech",
      fr: "Prise en Charge de la Démence à Domicile",
      ar: "رعاية مرضى الخرف بالمنزل في مراكش",
    },
    subtitle: {
      en: "Memory Care, Household Safety, and Gentle Routines",
      fr: "Stimulation cognitive, repères et sécurité à domicile",
      ar: "تنشيط الذاكرة، تهيئة المنزل لسلامة المريض، وروتين يومي هادئ",
    },
    metaTitle: {
      en: "Dementia Care Marrakech | Dementia Home Nurse",
      fr: "Suivi Démence Marrakech | Garde Malade Démence Domicile",
      ar: "رعاية الخرف مراكش | جليس مريض الخرف بالمنزل",
    },
    metaDescription: {
      en: "Dementia home care in Marrakech. Qualified nurses and caregivers for safety, daily routines, and memory support.",
      fr: "Accompagnement de la démence à domicile à Marrakech. Infirmiers qualifiés pour assurer la sécurité et la stimulation cognitive du patient.",
      ar: "رعاية منزلية لمرضى الخرف في مراكش. ممرضون مؤهلون ومقدمو رعاية للحفاظ على سلامة المريض وروتينه اليومي وتنشيط ذاكرته.",
    },
    keywords: {
      en: [
        "dementia care Marrakech",
        "home nurse dementia Marrakech",
        "dementia caregiver Marrakech",
        "vascular dementia care home",
      ],
      fr: [
        "suivi démence Marrakech",
        "garde malade démence Marrakech",
        "aide démence à domicile",
        "démence sénile accompagnement",
      ],
      ar: [
        "رعاية الخرف مراكش",
        "تمريض منزلي لمرضى الخرف",
        "جليس مريض الخرف بالمنزل بمراكش",
        "التعامل مع الخرف الشيخوخي",
      ],
    },
    description: {
      en: "Dementia conditions (including vascular and senile dementia) present complex behavioral challenges. Our caregivers offer experienced support to manage mood shifts, create a secure physical environment to prevent accidents, establish reassuring daily structures, and support general health.",
      fr: "Les démences (séniles, vasculaires...) entraînent des troubles cognitifs et comportementaux complexes. Nos intervenants proposent une garde sécurisante, préviennent les accidents domestiques et instaurent un cadre quotidien stable.",
      ar: "يتسبب الخرف (بأنواعه المختلفة كالأوعية الدموية والشيخوخي) في اضطرابات سلوكية ومعرفية صعبة. يوفر فريقنا بيئة منزلية هادئة تحدّ من خطر ضياع المريض وتخفف من تقلب المزاج.",
    },
    highlights: {
      en: [
        "Creation of a safe living space to reduce the risk of falls and disorientation",
        "Soft redirection techniques to manage anxiety and wandering",
        "Cognitive exercises and memory games",
        "Comprehensive health monitoring and family support",
      ],
      fr: [
        "Aménagement sécurisé de l'espace de vie pour éviter les accidents",
        "Techniques d'apaisement pour canaliser l'errance ou l'agitation",
        "Jeux de mémoire et exercices cognitifs adaptés",
        "Suivi de l'état de santé général et écoute des aidants",
      ],
      ar: [
        "تهيئة مساحة معيشية آمنة لتقليل خطر السقوط أو تيهان المريض",
        "أساليب تهدئة لطيفة للتعامل مع التوتر والمشي المتكرر بلا هدف",
        "ألعاب تنشيط الذاكرة وتمارين الإدراك المعرفي",
        "متابعة صحية شاملة ودعم مستمر لأفراد الأسرة",
      ],
    },
    faqs: {
      en: [
        {
          q: "How do you handle memory loss confusion?",
          a: "We avoid arguing or correcting the patient. Instead, we validate their feelings, use simple terms, and gently redirect their attention to comforting activities.",
        },
      ],
      fr: [
        {
          q: "Comment gérez-vous la confusion liée aux pertes de mémoire ?",
          a: "Nous évitons de contredire le patient. Nous validons son ressenti, parlons calmement avec des mots simples et captons son intérêt sur une autre activité.",
        },
      ],
      ar: [
        {
          q: "كيف تتعاملون مع تشتت المريض وفقدان الذاكرة؟",
          a: "نتجنب تماماً مجادلة المريض أو تصحيحه بشدة. بدلاً من ذلك، نتفهم مشاعره، نتحدث بعبارات بسيطة، ونوجه انتباهه بلطف إلى شيء مريح ومألوف.",
        },
      ],
    },
  },

  "home-nursing-marrakech": {
    slug: "home-nursing-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Medina",
        "Kasbah",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Massira",
        "Daoudiate",
        "Route de l'Ourika",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Médina",
        "Kasbah",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Massira",
        "Daoudiate",
        "Route de l'Ourika",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "المدينة العتيقة",
        "القصبة",
        "أكدال",
        "النخيل",
        "تاركة",
        "المسيرة",
        "الداوديات",
        "طريق أوريكا",
      ],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Home nursing", fr: "Soins infirmiers", ar: "التمريض المنزلي" },
    procedures: ["standard-nursing-visit", "simple-dressing", "im-injection", "iv-infusion"],
    category: "pillar",
    title: {
      en: "Home Nursing Services in Marrakech",
      fr: "Soins Infirmiers à Domicile à Marrakech",
      ar: "رعاية تمريضية منزلية في مراكش",
    },
    subtitle: {
      en: "Qualified Home Nursing, Day and Night",
      fr: "Soins infirmiers à domicile par des infirmiers qualifiés",
      ar: "دعم تمريضي منزلي من ممرضين مؤهلين",
    },
    metaTitle: {
      en: "Home Nursing Marrakech | Qualified Home Nursing",
      fr: "Soins à Domicile Marrakech | Soins Infirmiers Professionnels",
      ar: "تمريض منزلي مراكش | رعاية تمريضية منزلية",
    },
    metaDescription: {
      en: "Home nursing in Marrakech, on prescription: dressings, infusions, blood tests, elderly care. Written summary every week for regular follow-ups.",
      fr: "Soins infirmiers à domicile à Marrakech, sur prescription : pansements, perfusions, prélèvements, suivi des personnes âgées. Synthèse écrite chaque semaine.",
      ar: "تمريض منزلي بمراكش بوصفة طبية: غيار الجروح، المحاليل الوريدية، سحب الدم، ورعاية كبار السن. ملخص مكتوب كل أسبوع للمتابعات المنتظمة.",
    },
    keywords: {
      en: [
        "home nursing Marrakech",
        "healthcare at home Marrakech",
        "medical care at home Marrakech",
        "home nursing services Marrakech",
        "English speaking nurse Marrakech",
      ],
      fr: [
        "soins à domicile Marrakech",
        "soins infirmiers à domicile Marrakech",
        "infirmier à domicile Marrakech",
        "infirmière à domicile Marrakech",
        "soins de santé à domicile",
      ],
      ar: [
        "ممرض منزلي مراكش",
        "رعاية طبية منزلية مراكش",
        "تمريض منزلي في مراكش",
        "خدمات صحية بالمنزل مراكش",
      ],
    },
    description: {
      en: "Sanad Care provides home nursing and clinical care in your home, villa or hotel in Marrakech. Our qualified nurses follow your doctor's prescription and stay by your side, with a written summary every week for the family and the doctor.",
      fr: "Sanad Care propose des soins infirmiers et une assistance médicale à votre domicile, riad ou hôtel à Marrakech. Nos infirmiers qualifiés suivent la prescription de votre médecin, avec une synthèse écrite chaque semaine pour la famille et le médecin.",
      ar: "يقدم سند كير رعاية تمريضية منزلية مباشرة في منزلك أو فيلتك أو فندقك بمراكش. يتبع ممرضونا المؤهلون وصفة طبيبك، مع ملخص مكتوب كل أسبوع للعائلة وللطبيب.",
    },
    highlights: {
      en: [
        "Qualified nurses for home care",
        "Regular visits and night shifts",
        "English, French, and Arabic speaking staff",
        "Coordination with your doctors and clinics",
        "Written summary every week for the family and the doctor",
      ],
      fr: [
        "Infirmiers qualifiés pour les soins à domicile",
        "Visites régulières et gardes de nuit possibles",
        "Personnel parlant français, anglais et arabe",
        "Coordination avec vos médecins traitants et cliniques",
        "Synthèse écrite chaque semaine pour la famille et le médecin",
      ],
      ar: [
        "ممرضون مؤهلون للرعاية المنزلية",
        "زيارات منتظمة ومناوبات ليلية ممكنة",
        "طاقم يتحدث العربية والفرنسية والإنجليزية",
        "تنسيق مع طبيبك المعالج والمصحات",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب",
      ],
    },
    faqs: {
      en: [
        {
          q: "What services do your home nurses provide in Marrakech?",
          a: "Our home nurses handle injections, IV therapy, wound dressings, blood collections, post-surgery recovery, and regular clinical monitoring.",
        },
        {
          q: "Do you have English speaking nurses for tourists?",
          a: "Yes, we have multilingual nurses fluent in English, French, and Arabic to support residents and tourists visiting Marrakech.",
        },
      ],
      fr: [
        {
          q: "Quels soins peuvent être dispensés à domicile ?",
          a: "Nos infirmiers s'occupent des injections, perfusions, pansements simples et complexes, prises de sang, et du suivi des constantes.",
        },
        {
          q: "Avez-vous des infirmiers anglophones pour les touristes ?",
          a: "Oui, nos infirmiers sont multilingues — anglais, français et arabe — pour accompagner les résidents et les touristes de passage à Marrakech.",
        },
      ],
      ar: [
        {
          q: "ما هي الخدمات التمريضية التي تقدمونها في المنزل؟",
          a: "يقدم ممرضونا الحقن بجميع أنواعها، تركيب المحاليل الوريدية، العناية بالجروح والضمادات، سحب الدم، ومراقبة المؤشرات الحيوية.",
        },
        {
          q: "هل يتوفر لديكم ممرضون يتحدثون الإنجليزية للسياح؟",
          a: "نعم، لدينا طاقم تمريضي متعدد اللغات يتحدث الإنجليزية والفرنسية والعربية لتقديم الرعاية الكاملة لزوار وسياح مراكش.",
        },
      ],
    },
  },

  "nurse-at-home-marrakech": {
    slug: "nurse-at-home-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Agdal",
        "Targa",
        "Massira",
        "Daoudiate",
        "Medina",
        "Kasbah",
        "Palmeraie",
        "Menara",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Agdal",
        "Targa",
        "Massira",
        "Daoudiate",
        "Médina",
        "Kasbah",
        "Palmeraie",
        "Ménara",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "أكدال",
        "تاركة",
        "المسيرة",
        "الداوديات",
        "المدينة العتيقة",
        "القصبة",
        "النخيل",
        "المنارة",
      ],
    },
    packs: [],
    shortTitle: { en: "Nurse at home", fr: "Infirmier à domicile", ar: "ممرض في المنزل" },
    procedures: ["standard-nursing-visit", "im-injection", "iv-infusion"],
    category: "service",
    title: {
      en: "Nurse at Home in Marrakech",
      fr: "Infirmier à Domicile à Marrakech",
      ar: "ممرض بالمنزل في مراكش",
    },
    subtitle: {
      en: "Qualified Nurses for Short or Long-Term Medical Care",
      fr: "Infirmiers qualifiés pour soins ponctuels ou continus",
      ar: "ممرضون مؤهلون للرعاية الطبية قصيرة أو طويلة الأمد",
    },
    metaTitle: {
      en: "Nurse at Home Marrakech | Private Home Nursing",
      fr: "Infirmier à Domicile Marrakech | Infirmière Libérale Privée",
      ar: "ممرض منزلي مراكش | خدمة تمريض منزلي خصوصي",
    },
    metaDescription: {
      en: "Home nursing in Marrakech, on prescription: dressings, infusions, blood tests, elderly care. Written summary every week for regular follow-ups.",
      fr: "Soins infirmiers à domicile à Marrakech, sur prescription : pansements, perfusions, prélèvements, suivi des personnes âgées. Synthèse écrite chaque semaine.",
      ar: "تمريض منزلي بمراكش بوصفة طبية: غيار الجروح، المحاليل الوريدية، سحب الدم، ورعاية كبار السن. ملخص مكتوب كل أسبوع للمتابعات المنتظمة.",
    },
    keywords: {
      en: [
        "nurse at home Marrakech",
        "private nurse Marrakech",
        "home nursing visit Marrakech",
        "urgent nurse visit Marrakech",
      ],
      fr: [
        "infirmier à domicile Marrakech",
        "infirmière à domicile Marrakech",
        "soins infirmiers Marrakech",
        "visite infirmier Marrakech",
      ],
      ar: [
        "ممرض منزلي مراكش",
        "ممرضة منزلية في مراكش",
        "خدمة تمريض خصوصي مراكش",
        "زيارة تمريضية عاجلة مراكش",
      ],
    },
    description: {
      en: "Whether you need a single visit for an injection or a nurse for regular follow-up, our qualified nurses are at your service. We choose the profile that fits each patient's needs.",
      fr: "Que ce soit pour une injection unique ou pour un suivi régulier, nos infirmiers qualifiés sont à votre service. Nous choisissons le profil adapté aux besoins de chaque patient.",
      ar: "سواء كنت بحاجة إلى زيارة واحدة لإعطاء حقنة أو ممرض لمتابعة منتظمة، فإن ممرضينا المؤهلين رهن خدمتكم بمراكش.",
    },
    highlights: {
      en: [
        "Qualified nurses",
        "Strict compliance with doctor prescriptions",
        "Visits for scheduled or urgent care",
        "Caring and respectful approach",
      ],
      fr: [
        "Infirmiers qualifiés",
        "Respect strict des prescriptions médicales",
        "Visites pour soins programmés ou urgents",
        "Approche douce axée sur le confort et la dignité",
      ],
      ar: [
        "ممرضون مؤهلون",
        "التزام دقيق بالوصفات الطبية وتعليمات الأطباء",
        "إمكانية الحضور للزيارات العاجلة",
        "عناية تركز على كرامة المريض وراحته",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can I book a nurse for a 24-hour shift?",
          a: "Yes, we provide 12-hour and 24-hour continuous nursing supervision for patients requiring close monitoring.",
        },
      ],
      fr: [
        {
          q: "Puis-je avoir un infirmier pour des gardes de nuit ?",
          a: "Oui, nous proposons des gardes de nuit et des surveillances continues de 12h ou 24h selon la situation médicale.",
        },
      ],
      ar: [
        {
          q: "هل يمكنني حجز ممرض لمناوبة 24 ساعة؟",
          a: "نعم، نحن نوفر رعاية تمريضية مستمرة على مدار 12 أو 24 ساعة للمرضى الذين يحتاجون لمراقبة دقيقة ومستمرة.",
        },
      ],
    },
  },

  "blood-test-at-home-marrakech": {
    slug: "blood-test-at-home-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Agdal",
        "Targa",
        "Massira",
        "Daoudiate",
        "Medina",
        "Palmeraie",
        "Menara",
        "Route de l'Ourika",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Agdal",
        "Targa",
        "Massira",
        "Daoudiate",
        "Médina",
        "Palmeraie",
        "Ménara",
        "Route de l'Ourika",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "أكدال",
        "تاركة",
        "المسيرة",
        "الداوديات",
        "المدينة العتيقة",
        "النخيل",
        "المنارة",
        "طريق أوريكا",
      ],
    },
    packs: [],
    shortTitle: { en: "Blood test", fr: "Prise de sang", ar: "سحب الدم" },
    procedures: ["blood-sampling"],
    category: "service",
    title: {
      en: "Blood Test & Collection at Home in Marrakech",
      fr: "Prélèvement Sanguin à Domicile à Marrakech",
      ar: "تحليل وسحب الدم في المنزل بمراكش",
    },
    subtitle: {
      en: "Convenient Home Sample Collection with Safe Lab Delivery",
      fr: "Prélèvement de sang à domicile et acheminement sécurisé au laboratoire",
      ar: "سحب عينات الدم بشكل مريح من المنزل مع نقل آمن للمختبر",
    },
    metaTitle: {
      en: "Blood Test at Home Marrakech | Home Sample Collection",
      fr: "Prise de Sang à Domicile Marrakech | Laboratoire à Domicile",
      ar: "تحليل دم منزلي مراكش | سحب عينات الدم في المنزل",
    },
    metaDescription: {
      en: "Blood test at home or hotel in Marrakech. A qualified nurse takes the sample and delivers it to a partner laboratory.",
      fr: "Prise de sang à domicile ou à l'hôtel à Marrakech. Un infirmier qualifié effectue le prélèvement et le dépose au laboratoire partenaire.",
      ar: "سحب الدم في المنزل أو الفندق بمراكش. ممرض مؤهل يأخذ العينة ويوصلها إلى المختبر الشريك.",
    },
    keywords: {
      en: [
        "blood test at home Marrakech",
        "home blood collection Marrakech",
        "blood test for tourists Marrakech",
        "nurse blood collection Marrakech",
      ],
      fr: [
        "prise de sang à domicile Marrakech",
        "laboratoire à domicile Marrakech",
        "prélèvement sanguin Marrakech",
        "analyse de sang à domicile",
      ],
      ar: [
        "تحليل دم في المنزل مراكش",
        "سحب دم منزلي بمراكش",
        "تحليل دم للسياح في مراكش",
        "أخذ عينات الدم بالمنزل",
      ],
    },
    description: {
      en: "Qualified nurses collect blood samples at your residence or hotel room and deliver them to a partner laboratory in Marrakech. The analysis results are issued by the laboratory.",
      fr: "Des infirmiers qualifiés effectuent le prélèvement de vos bilans sanguins chez vous ou à votre hôtel, puis déposent les tubes au laboratoire partenaire à Marrakech. Les résultats d'analyse sont délivrés par le laboratoire.",
      ar: "ممرضون مؤهلون يأخذون عينة الدم في منزلك أو غرفتك بالفندق ويوصلونها إلى المختبر الشريك بمراكش. نتائج التحليل تصدر عن المختبر.",
    },
    highlights: {
      en: [
        "Gentle collection technique and strict hygiene",
        "Delivery to a partner laboratory in Marrakech",
        "Results sent to you by the laboratory",
        "Suitable for elderly people, children, and hotel guests",
      ],
      fr: [
        "Technique de prélèvement douce et hygiène stricte",
        "Acheminement au laboratoire partenaire dans le respect de la chaîne du froid",
        "Résultats transmis par le laboratoire partenaire",
        "Idéal pour personnes âgées, enfants ou touristes à l'hôtel",
      ],
      ar: [
        "سحب الدم بلطف مع تعقيم كامل",
        "نقل العينة إلى المختبر الشريك بمراكش",
        "النتائج تصدر عن المختبر وتُرسل إليك",
        "مناسب لكبار السن والأطفال ونزلاء الفنادق",
      ],
    },
    faqs: {
      en: [
        {
          q: "Are the laboratory analysis fees included in the price?",
          a: "No, our service covers the nurse's visit, equipment, collection, and delivery to the lab. The laboratory bills the analysis costs separately.",
        },
      ],
      fr: [
        {
          q: "Les frais d'analyse du laboratoire sont-ils inclus ?",
          a: "Non, notre prestation comprend le déplacement de l'infirmier, le matériel, le prélèvement et le dépôt au labo. Les analyses sont facturées par le laboratoire.",
        },
      ],
      ar: [
        {
          q: "هل رسوم المختبر للتحليل مشمولة في السعر؟",
          a: "لا، تغطي خدمتنا زيارة الممرض، المستلزمات، عملية السحب والنقل. يقوم المختبر بفوترة تكاليف التحليل بشكل منفصل.",
        },
      ],
    },
  },

  "injection-at-home-marrakech": {
    slug: "injection-at-home-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Medina",
        "Kasbah",
        "Agdal",
        "Palmeraie",
        "Prestigia",
        "Targa",
        "Massira",
        "Route de l'Ourika",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Médina",
        "Kasbah",
        "Agdal",
        "Palmeraie",
        "Prestigia",
        "Targa",
        "Massira",
        "Route de l'Ourika",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "المدينة العتيقة",
        "القصبة",
        "أكدال",
        "النخيل",
        "برستيجيا",
        "تاركة",
        "المسيرة",
        "طريق أوريكا",
      ],
    },
    packs: [],
    shortTitle: { en: "Injections", fr: "Injections", ar: "الحقن" },
    procedures: ["im-injection", "sc-injection"],
    category: "service",
    title: {
      en: "Injections at Home in Marrakech, on Prescription",
      fr: "Injections à domicile à Marrakech, sur prescription",
      ar: "الحقن في المنزل في مراكش، بوصفة طبية",
    },
    subtitle: {
      en: "A qualified nurse comes with your prescription, stays a few minutes after the injection and checks that all is well.",
      fr: "Un infirmier qualifié vient avec votre ordonnance, reste quelques minutes après l'injection et vérifie que tout va bien.",
      ar: "ممرض مؤهل يأتيك بوصفة طبيبك، ويبقى معك دقائق بعد الحقنة للتأكد أن كل شيء بخير.",
    },
    metaTitle: {
      en: "Injections at Home in Marrakech on Prescription | Sanad Care",
      fr: "Injections à domicile ou à l'hôtel à Marrakech | Sanad Care",
      ar: "الحقن في المنزل بمراكش، بوصفة طبية | سند كير",
    },
    metaDescription: {
      en: "A qualified nurse comes to your home or hotel in Marrakech for a prescribed injection: intramuscular, subcutaneous or IV, on your doctor's prescription.",
      fr: "Un infirmier qualifié se déplace à votre domicile ou hôtel à Marrakech pour une injection prescrite : intramusculaire, sous-cutanée ou intraveineuse.",
      ar: "ممرض مؤهل يأتيك إلى البيت أو الفندق في مراكش لحقنة موصوفة: عضلي، تحت الجلد أو وريدي، حسب وصفة طبيبك.",
    },
    keywords: {
      en: [
        "injection at home Marrakech",
        "intramuscular injection Marrakech",
        "subcutaneous injection Marrakech",
        "nurse for injection Marrakech",
      ],
      fr: [
        "injection à domicile Marrakech",
        "piqûre à domicile Marrakech",
        "injection intramusculaire Marrakech",
        "injection sous-cutanée Marrakech",
      ],
      ar: [
        "حقن منزلي مراكش",
        "حقنة عضلية في المنزل مراكش",
        "حقن تحت الجلد مراكش",
        "ممرض لإعطاء الحقن بالمنزل",
      ],
    },
    description: {
      en: "Without travelling to a clinic, a qualified nurse gives you the injections prescribed by your doctor: insulin, anticoagulants, antibiotics, painkillers or vitamins. Each visit follows your prescription, with single-use sterile equipment and a short check after the injection. Foreign prescriptions are accepted; the partner doctor is consulted when in doubt. We are not an emergency service: in an emergency, call 141.",
      fr: "Sans vous déplacer en clinique, un infirmier qualifié vous administre les injections prescrites par votre médecin : insuline, anticoagulants, antibiotiques, antalgiques ou vitamines. Chaque visite suit votre ordonnance, avec du matériel stérile à usage unique et une courte surveillance après l'injection. Les ordonnances étrangères sont acceptées ; le médecin partenaire est consulté en cas de doute. Nous ne sommes pas un service d'urgence : en cas d'urgence, appelez le 141.",
      ar: "دون التنقل إلى المستوصف، يعطيك ممرض مؤهل الحقن التي وصفها طبيبك: الأنسولين، مضادات التخثر، المضادات الحيوية، مسكنات الألم أو الفيتامينات، حسب الوصفة، بمعدات معقمة للاستعمال الواحد ومراقبة قصيرة بعد الحقنة. نقبل الوصفات الأجنبية، ونرجع إلى الطبيب الشريك عند أي شك. لسنا خدمة إسعاف: في حالة الخطر اتصل بالرقم 141.",
    },
    highlights: {
      en: [
        "Strict adherence to your doctor's prescription",
        "Sterile single-use equipment and safe disposal of medical waste",
        "A few minutes of monitoring after the injection",
        "IM, SC and IV injections, on prescription; foreign prescriptions accepted",
        "The nurse shows their Sanad Care card on arrival; a coordinator nurse follows each patient's plan",
        "You can ask to change the nurse at any time",
      ],
      fr: [
        "Respect strict de l'ordonnance de votre médecin",
        "Matériel stérile à usage unique et élimination sûre des déchets médicaux",
        "Quelques minutes de surveillance après l'injection",
        "Injections IM, sous-cutanées et IV, sur prescription ; ordonnances étrangères acceptées",
        "L'infirmier présente sa carte Sanad Care en arrivant ; un infirmier coordinateur suit le plan de chaque patient",
        "Vous pouvez demander à changer d'infirmier à tout moment",
      ],
      ar: [
        "التزام دقيق بوصفة طبيبك",
        "معدات معقمة للاستعمال الواحد والتخلص الآمن من النفايات الطبية",
        "مراقبة المريض دقائق بعد الحقنة",
        "حقن عضلي، تحت الجلد ووريدي، بوصفة طبية، ونقبل الوصفات الأجنبية",
        "الممرض يُظهر بطاقة سند كير عند وصوله، وممرض منسّق يتابع خطة كل مريض",
        "يمكنك أن تطلب تغيير الممرض في أي وقت",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do I need a prescription?",
          a: "Yes, for your safety. We accept foreign prescriptions; if anything is unclear, we refer to the partner doctor.",
        },
        {
          q: "How much does a visit cost?",
          a: "It depends on the type of injection and the place; we confirm it in writing before the visit.",
        },
        {
          q: "Do you come to hotels and riads?",
          a: "Yes, to hotels and riads in Marrakech.",
        },
        {
          q: "What languages do you speak?",
          a: "Darija, Arabic, French and English.",
        },
        {
          q: "How do I pay, and can I cancel?",
          a: "Payment in cash or by bank transfer only, with a detailed invoice for each visit. Cancellation is free if you inform us before the nurse arrives; after arrival, travel fees apply.",
        },
        {
          q: "What should I do in an emergency?",
          a: "We are not an emergency service. In an emergency, call 141.",
        },
      ],
      fr: [
        {
          q: "Faut-il une ordonnance ?",
          a: "Oui, pour votre sécurité. Nous acceptons les ordonnances étrangères ; en cas de doute, nous consultons le médecin partenaire.",
        },
        {
          q: "Quel est le tarif d'une visite ?",
          a: "Il dépend du type d'injection et du lieu ; nous vous le confirmons par écrit avant la visite.",
        },
        {
          q: "Venez-vous à l'hôtel ou au riad ?",
          a: "Oui, dans les hôtels et riads de Marrakech.",
        },
        {
          q: "Quelles langues parlez-vous ?",
          a: "Darija, arabe, français et anglais.",
        },
        {
          q: "Comment payer et comment annuler ?",
          a: "Paiement en espèces ou par virement bancaire uniquement, avec facture détaillée pour chaque visite. Annulation gratuite si vous nous prévenez avant l'arrivée de l'infirmier ; après son arrivée, des frais de déplacement s'appliquent.",
        },
        {
          q: "Que faire en cas d'urgence ?",
          a: "Nous ne sommes pas un service d'urgence. En cas d'urgence, appelez le 141.",
        },
      ],
      ar: [
        {
          q: "هل أحتاج وصفة طبية؟",
          a: "نعم، لسلامتك. نقبل الوصفات الأجنبية، وعند أي شك نرجع إلى الطبيب الشريك.",
        },
        {
          q: "كم تعرفة الزيارة؟",
          a: "تختلف حسب نوع الحقنة والمكان، ونؤكدها لك كتابياً قبل الزيارة.",
        },
        {
          q: "هل تأتون إلى الفندق أو الرياض؟",
          a: "نعم، إلى الفنادق والرياضات في مراكش.",
        },
        {
          q: "بأي لغة تتحدثون؟",
          a: "الدارجة، العربية، الفرنسية والإنجليزية.",
        },
        {
          q: "كيف يتم الدفع والإلغاء؟",
          a: "الدفع نقداً أو بتحويل بنكي فقط، مع فاتورة مفصّلة لكل زيارة. الإلغاء مجاني إذا أخبرتنا قبل وصول الممرض، وبعد وصوله تُحتسب رسوم التنقل.",
        },
        {
          q: "ماذا أفعل في حالة الخطر؟",
          a: "لسنا خدمة إسعاف. في حالة الخطر اتصل بالرقم 141.",
        },
      ],
    },
  },

  "wound-care-marrakech": {
    slug: "wound-care-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Medina",
        "Kasbah",
        "Amelkis",
        "Prestigia",
        "Massira",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Médina",
        "Kasbah",
        "Amelkis",
        "Prestigia",
        "Massira",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "أكدال",
        "النخيل",
        "تاركة",
        "المدينة العتيقة",
        "القصبة",
        "أملاكيس",
        "برستيجيا",
        "المسيرة",
      ],
    },
    packs: [],
    shortTitle: { en: "Wound care", fr: "Soins des plaies", ar: "العناية بالجروح" },
    procedures: ["simple-dressing", "complex-dressing", "stitch-removal"],
    category: "service",
    title: {
      en: "Wound Care & Dressing Changes at Home",
      fr: "Soins des Plaies et Pansements à Domicile",
      ar: "العناية بالجروح وتغيير الضمادات في المنزل",
    },
    subtitle: {
      en: "Post-Surgery Dressing, Ulcer Treatment, and Infected Wound Management",
      fr: "Pansements post-opératoires, traitement d'escarres et plaies infectées",
      ar: "ضمادات ما بعد الجراحة، علاج قرح الفراش، والعناية بالجروح الملتهبة",
    },
    metaTitle: {
      en: "Wound Care Marrakech | Home Dressing Change",
      fr: "Pansement à Domicile Marrakech | Soins des Plaies",
      ar: "ضمادة وتضميد الجروح بالمنزل مراكش | علاج قرح الفراش",
    },
    metaDescription: {
      en: "Wound care and dressing changes at home in Marrakech. Post-surgical dressing, bedsore treatment, and complex wound management by qualified nurses.",
      fr: "Soins des plaies et changement de pansements à domicile à Marrakech. Pansements chirurgicaux, traitement des escarres par des infirmiers qualifiés.",
      ar: "رعاية احترافية للجروح وتغيير الضمادات في المنزل بمراكش. ضمادات العمليات الجراحية، علاج قرح الفراش، والعناية بالجروح المعقدة بواسطة ممرضين.",
    },
    keywords: {
      en: [
        "wound care Marrakech",
        "dressing change Marrakech",
        "post surgery dressing change Marrakech",
        "pressure ulcer treatment Marrakech",
      ],
      fr: [
        "pansement à domicile Marrakech",
        "soins des plaies Marrakech",
        "changement de pansement Marrakech",
        "traitement escarres à domicile",
      ],
      ar: [
        "تضميد الجروح بالمنزل مراكش",
        "تغيير الضمادات في المنزل بمراكش",
        "علاج قرح الفراش في المنزل",
        "تضميد جروح العمليات الجراحية",
      ],
    },
    description: {
      en: "Improper wound care can lead to serious infections and delayed recovery. Our nurses specialize in surgical staples/stitches removal, simple post-op dressings, and sterile dressing changes for chronic wounds and bedsores.",
      fr: "Des soins inadaptés peuvent retarder la cicatrisation et causer des infections. Nos infirmiers s'occupent du retrait des fils/agrafes, des pansements chirurgicaux et des pansements stériles pour plaies chroniques et escarres.",
      ar: "تتطلب الجروح عناية دقيقة لتجنب الالتهابات. يقدم ممرضونا خدمات إزالة الغرز أو الدبابيس الجراحية، غيار الجروح العادية، وعلاج القرح الجلدية المعقدة وقرح الفراش بطرق معقمة.",
    },
    highlights: {
      en: [
        "Stitch and staple removal protocols",
        "Aseptic wound cleansing and disinfection",
        "Specialized dressings (hydrocolloid, alginate) based on wound stage",
        "Written summary every week for the family and the doctor",
      ],
      fr: [
        "Retrait sécurisé des fils de suture et agrafes",
        "Nettoyage et désinfection en milieu stérile",
        "Application de pansements spécifiques (hydrocolloïdes, alginates)",
        "Synthèse écrite chaque semaine pour la famille et le médecin",
      ],
      ar: [
        "بروتوكولات إزالة الخيوط والدبابيس الجراحية بأمان",
        "تنظيف وتطهير الجروح تحت ظروف تعقيم كاملة",
        "استخدام ضمادات متخصصة بحسب نوع ومرحلة الجرح",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب",
      ],
    },
    faqs: {
      en: [
        {
          q: "How often should my dressing be changed?",
          a: "The frequency depends on the surgeon's instructions or the wound state, from changes every day to every 48/72 hours.",
        },
      ],
      fr: [
        {
          q: "À quelle fréquence faut-il refaire le pansement ?",
          a: "La fréquence dépend des consignes du chirurgien ou du type de plaie (tous les jours, tous les 2 ou 3 jours).",
        },
      ],
      ar: [
        {
          q: "كم مرة يجب تغيير الضمادة على الجرح؟",
          a: "يعتمد معدل تغيير الضمادة على تعليمات الجراح المشرف أو حالة الجرح (كل يوم، أو كل يومين، أو كل ثلاثة أيام).",
        },
      ],
    },
  },

  "post-surgery-care-marrakech": {
    slug: "post-surgery-care-marrakech",
    areas: {
      en: [
        "Hivernage",
        "Gueliz",
        "Palmeraie",
        "Agdal",
        "Amelkis",
        "Prestigia",
        "Al Maaden",
        "Route de l'Ourika",
        "Medina",
        "Kasbah",
      ],
      fr: [
        "Hivernage",
        "Guéliz",
        "Palmeraie",
        "Agdal",
        "Amelkis",
        "Prestigia",
        "Al Maaden",
        "Route de l'Ourika",
        "Médina",
        "Kasbah",
      ],
      ar: [
        "الهيفرناج",
        "جليز",
        "النخيل",
        "أكدال",
        "أملاكيس",
        "برستيجيا",
        "المعادن",
        "طريق أوريكا",
        "المدينة العتيقة",
        "القصبة",
      ],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Post-surgery care", fr: "Après-opératoire", ar: "ما بعد الجراحة" },
    procedures: ["standard-nursing-visit", "simple-dressing", "im-injection", "iv-infusion"],
    category: "service",
    title: {
      en: "Post-Surgery Home Care in Marrakech",
      fr: "Soins Post-Opératoires à Domicile à Marrakech",
      ar: "الرعاية المنزلية ما بعد الجراحة في مراكش",
    },
    subtitle: {
      en: "Clinical Monitoring and Assistance for a Safe Recovery After Operation",
      fr: "Surveillance clinique et aide à la récupération après chirurgie",
      ar: "المراقبة الطبية والمساعدة لتعافٍ آمن بعد العمليات الجراحية",
    },
    metaTitle: {
      en: "Post-Surgery Care Marrakech | Post-Op Nursing Home Visit",
      fr: "Soins Post-Opératoires Marrakech | Convalescence Domicile",
      ar: "رعاية ما بعد الجراحة مراكش | تمريض منزلي بعد العمليات",
    },
    metaDescription: {
      en: "Post-surgery care at home in Marrakech. Wound monitoring, pain management, drain care, and recovery support by qualified nurses.",
      fr: "Soins post-opératoires à domicile à Marrakech. Gestion de la douleur, surveillance des plaies et drains par des infirmiers qualifiés.",
      ar: "رعاية تمريضية ما بعد الجراحة بالمنزل في مراكش. مراقبة الجروح، إدارة وتخفيف الألم، العناية بموضع الجراحة وتسهيل فترة النقاهة.",
    },
    keywords: {
      en: [
        "post surgery care Marrakech",
        "recovery after surgery Marrakech",
        "post surgery nurse Marrakech",
        "care after cosmetic surgery Marrakech",
      ],
      fr: [
        "soins post opératoires Marrakech",
        "convalescence après chirurgie Marrakech",
        "infirmier post-opératoire Marrakech",
        "soins après chirurgie esthétique",
      ],
      ar: [
        "رعاية بعد العملية الجراحية مراكش",
        "نقاهة بعد الجراحة في المنزل",
        "ممرض بعد العمليات الجراحية",
        "رعاية بعد عمليات التجميل بمراكش",
      ],
    },
    description: {
      en: "Returning home after surgery can feel overwhelming. Our nurses ease this transition by managing vital signs, administering prescribed analgesics and anticoagulants, monitoring the surgical site, dressing wounds, and coordinating with your surgeon to prevent postoperative complications.",
      fr: "Le retour à la maison après une opération nécessite un suivi rigoureux. Nos infirmiers prennent en charge la surveillance des drains, la réfection des pansements, l'injection d'anticoagulants sur prescription et la gestion de la douleur conformément aux directives médicales.",
      ar: "العودة للمنزل بعد الجراحة تتطلب رعاية دقيقة. يقدم ممرضونا المتابعة الطبية للعلامات الحيوية، إعطاء مسكنات الألم ومضادات التخثر حسب الوصفة، ومراقبة موضع الجراحة وغيار الجروح لتفادي أي مضاعفات.",
    },
    highlights: {
      en: [
        "Surgical wound and incision site monitoring",
        "Administration of prescribed painkillers and injections",
        "Drain output tracking and safe emptying/removal",
        "Early detection of postoperative infections or thrombosis",
      ],
      fr: [
        "Surveillance clinique de la cicatrisation",
        "Administration de la médication antalgique prescrite",
        "Suivi, vidange et gestion des drains chirurgicaux",
        "Surveillance des signes de phlébite ou d'infection",
      ],
      ar: [
        "متابعة دقيقة لمكان الشق الجراحي والتئام الجرح",
        "إعطاء مسكنات الألم والأدوية الموصوفة بدقة",
        "العناية بموضع الجراحة وتغيير الضمادات بأمان",
        "الكشف المبكر عن أي علامات التهاب أو جلطات وريدية عميقة",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do you handle recovery after cosmetic surgery?",
          a: "Yes, we regularly assist patients recovering from cosmetic, orthopedic, and general surgical procedures.",
        },
      ],
      fr: [
        {
          q: "Assurez-vous le suivi après une chirurgie esthétique ?",
          a: "Oui, nos équipes accompagnent régulièrement les convalescences après chirurgie esthétique, orthopédique ou générale.",
        },
      ],
      ar: [
        {
          q: "هل تقدمون الرعاية المنزلية بعد عمليات التجميل؟",
          a: "نعم، نقدم رعاية نقاهة متخصصة بعد عمليات التجميل، جراحة العظام، والجراحات العامة والبطنية.",
        },
      ],
    },
  },

  "post-hospital-follow-up-marrakech": {
    slug: "post-hospital-follow-up-marrakech",
    areas: {
      en: [
        "Amerchich",
        "Daoudiate",
        "Semlalia",
        "Gueliz",
        "Agdal",
        "Targa",
        "Massira",
        "Hivernage",
        "M'hamid",
      ],
      fr: [
        "Amerchich",
        "Daoudiate",
        "Semlalia",
        "Guéliz",
        "Agdal",
        "Targa",
        "Massira",
        "Hivernage",
        "M'hamid",
      ],
      ar: [
        "أمرشيش",
        "الداوديات",
        "السملالية",
        "جليز",
        "أكدال",
        "تاركة",
        "المسيرة",
        "الهيفرناج",
        "المحاميد",
      ],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: {
      en: "Post-hospital follow-up",
      fr: "Suivi post-hospitalisation",
      ar: "متابعة بعد المستشفى",
    },
    procedures: ["standard-nursing-visit", "simple-dressing", "im-injection", "iv-infusion"],
    category: "service",
    title: {
      en: "Follow-Up After Hospital Discharge in Marrakech",
      fr: "Suivi après la sortie de l'hôpital à Marrakech",
      ar: "المتابعة بعد الخروج من المستشفى في مراكش",
    },
    subtitle: {
      en: "Nursing follow-up at home after a hospital stay, coordinated with the treating doctor",
      fr: "Maintien à domicile : suivi infirmier à la maison après une sortie d'hôpital, en coordination avec le médecin traitant.",
      ar: "متابعة تمريضية في البيت بعد الخروج من المستشفى، بتنسيق مع الطبيب المعالج.",
    },
    metaTitle: {
      en: "Post-Hospital Follow-Up in Marrakech | Home Nursing Care",
      fr: "Suivi après sortie d'hôpital à Marrakech | Soins à domicile",
      ar: "المتابعة بعد الخروج من المستشفى بمراكش | تمريض منزلي",
    },
    metaDescription: {
      en: "Nursing follow-up at home in Marrakech after a hospital stay: dressing changes, injections, monitoring and weekly written summary for the family and the doctor.",
      fr: "Suivi infirmier à domicile à Marrakech après hospitalisation : pansements, injections, surveillance et synthèse hebdomadaire pour la famille et le médecin.",
      ar: "متابعة تمريضية في البيت بمراكش بعد الخروج من المستشفى: غيار الجروح، الحقن، مراقبة الحالة، وملخص مكتوب كل أسبوع للعائلة وللطبيب.",
    },
    keywords: {
      en: [
        "post hospital follow-up Marrakech",
        "nursing after hospital discharge Marrakech",
        "home nursing after hospital stay",
        "post discharge care Marrakech",
      ],
      fr: [
        "suivi après hospitalisation Marrakech",
        "soins à domicile après sortie d'hôpital",
        "infirmier après hospitalisation Marrakech",
        "retour à domicile après hospitalisation",
      ],
      ar: [
        "متابعة بعد الخروج من المستشفى مراكش",
        "تمريض منزلي بعد الخروج من المستشفى",
        "رعاية بعد المستشفى بالمنزل",
        "متابعة النقاهة في المنزل",
      ],
    },
    description: {
      en: "After a hospital stay, the treating doctor often prescribes continued care: dressing changes, injections, IV treatments or regular monitoring. Sanad Care nurses continue this care at home, in coordination with the treating doctor, and send a written summary every week to the family and the doctor, with an immediate alert if anything changes.",
      fr: "Après une hospitalisation, le médecin traitant prescrit souvent des soins à poursuivre : pansements, injections, perfusions ou surveillance régulière. Les infirmiers Sanad Care poursuivent ces soins à domicile, en coordination avec le médecin traitant, et envoient une synthèse écrite chaque semaine à la famille et au médecin, avec une alerte immédiate en cas d'anomalie.",
      ar: "بعد الخروج من المستشفى، غالباً ما يصف الطبيب المعالج مواصلة العناية: غيار الجروح، الحقن، المحاليل أو المراقبة المنتظمة. يواصل ممرضو سند كير هذه الرعاية في البيت، بتنسيق مع الطبيب المعالج، ويرسلون ملخصاً مكتوباً كل أسبوع للعائلة وللطبيب، مع تنبيه فوري عند أي خلل.",
    },
    highlights: {
      en: [
        "Care continued at home after discharge, on the treating doctor's instructions",
        "Dressing changes, injections and IV treatments on prescription",
        "Vital signs monitoring and alert in case of change",
        "Written summary every week for the family and the doctor",
      ],
      fr: [
        "Poursuite à domicile des soins prescrits après la sortie",
        "Pansements, injections et perfusions sur prescription",
        "Surveillance des constantes et alerte en cas de changement",
        "Synthèse écrite chaque semaine pour la famille et le médecin",
      ],
      ar: [
        "مواصلة في البيت للعلاجات الموصوفة بعد الخروج",
        "غيار الجروح والحقن والمحاليل بوصفة طبية",
        "مراقبة العلامات الحيوية وتنبيه عند أي تغيير",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب",
      ],
    },
    faqs: {
      en: [
        {
          q: "How does the follow-up work?",
          a: "Your treating doctor indicates what needs to be continued after discharge. We follow those instructions at home and coordinate with him for any adjustment.",
        },
      ],
      fr: [
        {
          q: "Comment se déroule le suivi ?",
          a: "Votre médecin traitant indique ce qu'il faut poursuivre après la sortie. Nous appliquons ses consignes à domicile et le sollicitons pour tout ajustement.",
        },
      ],
      ar: [
        {
          q: "كيف تتم المتابعة؟",
          a: "طبيبك المعالج يحدد ما يجب مواصلته بعد الخروج. ننفّذ توصياته في البيت ونتواصل معه عند أي تعديل.",
        },
      ],
    },
  },

  "palliative-care-marrakech": {
    slug: "palliative-care-marrakech",
    areas: {
      en: ["Hivernage", "Agdal", "Palmeraie", "Targa", "Route de l'Ourika", "Gueliz", "Semlalia"],
      fr: ["Hivernage", "Agdal", "Palmeraie", "Targa", "Route de l'Ourika", "Guéliz", "Semlalia"],
      ar: ["الهيفرناج", "أكدال", "النخيل", "تاركة", "طريق أوريكا", "جليز", "السملالية"],
    },
    packs: [],
    shortTitle: { en: "Palliative care", fr: "Soins palliatifs", ar: "الرعاية التلطيفية" },
    procedures: [],
    category: "service",
    title: {
      en: "Palliative & End of Life Care at Home",
      fr: "Soins Palliatifs et Fin de Vie à Domicile",
      ar: "الرعاية التلطيفية ورعاية نهاية الحياة في المنزل",
    },
    subtitle: {
      en: "Comfort Care, Advanced Pain Management, and Family Support",
      fr: "Soins de confort, gestion de la douleur et soutien aux familles en fin de vie",
      ar: "رعاية تلطيفية لتخفيف الآلام ودعم النفسية للعائلات في المراحل المتقدمة",
    },
    metaTitle: {
      en: "Palliative Care Marrakech | End of Life Nursing Care",
      fr: "Soins Palliatifs Marrakech | Fin de Vie à Domicile",
      ar: "رعاية تلطيفية مراكش | تمريض منزلي للحالات الحرجة",
    },
    metaDescription: {
      en: "Professional palliative care at home in Marrakech. Dignified end of life nursing care, pain relief management, and emotional support for families.",
      fr: "Soins palliatifs à domicile à Marrakech. Accompagnement médicalisé dans la dignité, soulagement de la douleur et écoute des proches.",
      ar: "رعاية تلطيفية احترافية بالمنزل في مراكش. رعاية تمريضية تحفظ كرامة المريض في نهاية الحياة، تخفيف الآلام ودعم نفسي كامل للعائلة.",
    },
    keywords: {
      en: [
        "palliative care Marrakech",
        "end of life care Marrakech",
        "palliative nurse Marrakech",
        "home cancer care Marrakech",
      ],
      fr: [
        "soins palliatifs Marrakech",
        "fin de vie à domicile Marrakech",
        "infirmier palliatif Marrakech",
        "soins cancer à domicile Marrakech",
      ],
      ar: [
        "رعاية تلطيفية مراكش",
        "رعاية نهاية الحياة بالمنزل",
        "تمريض منزلي لمرضى السرطان بمراكش",
        "تخفيف الآلام بالمنزل",
      ],
    },
    description: {
      en: "Sanad Care provides comfort-oriented medical and psychological support for patients facing advanced or terminal illnesses. Our nurses specialize in pain management, symptom relief, hygiene, and supporting quality of life and dignity in the comfort of home.",
      fr: "Sanad Care accompagne les personnes en phase avancée de maladie avec une approche centrée sur le confort. Nos infirmiers sont formés au soulagement de la douleur, à la prévention de l'inconfort et à l'écoute bienveillante du patient et de ses proches.",
      ar: "يقدم سند كير دعماً طبياً ونفسياً مريحاً للمرضى الذين يواجهون أمراضاً مستعصية أو في مراحلها الأخيرة. يساعد ممرضونا في تخفيف الألم والأعراض، مع الحفاظ على كرامة المريض.",
    },
    highlights: {
      en: [
        "Monitoring of prescribed treatment and infusions",
        "Gentle hygiene, skin protection, and position changing",
        "Symptom management (nausea, respiratory distress)",
        "Compassionate emotional support for the patient and family",
      ],
      fr: [
        "Surveillance du traitement prescrit et des perfusions",
        "Soins d'hygiène et de confort, prévention des escarres",
        "Contrôle des symptômes pénibles (nausées, détresse respiratoire)",
        "Soutien psychologique et écoute pour la famille",
      ],
      ar: [
        "متابعة العلاج الموصوف والمحاليل الوريدية",
        "النظافة الشخصية اللطيفة، العناية بالجلد، وتغيير الوضعيات باستمرار",
        "إدارة الأعراض الصعبة (الغثيان، ضيق التنفس)",
        "دعم معنوي ونفسي رحيم للمريض وأفراد أسرته",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can you coordinate with cancer centers and doctors?",
          a: "Yes, our nurses work in direct coordination with oncology centers, treating physicians, and palliative care specialists.",
        },
      ],
      fr: [
        {
          q: "Travaillez-vous avec les oncologues du patient ?",
          a: "Oui, nos infirmiers travaillent en lien étroit avec les centres d'oncologie et les médecins traitants du patient.",
        },
      ],
      ar: [
        {
          q: "هل تنسقون مع أطباء ومراكز الأورام؟",
          a: "نعم، يعمل ممرضونا بالتنسيق المباشر مع مراكز علاج الأورام، الأطباء المعالجين وأخصائيي الرعاية التلطيفية.",
        },
      ],
    },
  },

  "disability-care-marrakech": {
    slug: "disability-care-marrakech",
    areas: {
      en: [
        "Targa",
        "Agdal",
        "Massira",
        "Daoudiate",
        "Gueliz",
        "Hivernage",
        "Palmeraie",
        "Amerchich",
      ],
      fr: [
        "Targa",
        "Agdal",
        "Massira",
        "Daoudiate",
        "Guéliz",
        "Hivernage",
        "Palmeraie",
        "Amerchich",
      ],
      ar: ["تاركة", "أكدال", "المسيرة", "الداوديات", "جليز", "الهيفرناج", "النخيل", "أمرشيش"],
    },
    packs: [],
    shortTitle: { en: "Disability care", fr: "Handicap", ar: "رعاية ذوي الاحتياجات" },
    procedures: [],
    category: "service",
    title: {
      en: "Disability & Handicap Care at Home",
      fr: "Aide au Handicap à Domicile à Marrakech",
      ar: "رعاية ذوي الاحتياجات الخاصة في المنزل",
    },
    subtitle: {
      en: "Home Assistance and Dedicated Care for Adults and Children with Limited Mobility",
      fr: "Assistance personnalisée et soins pour personnes en situation de handicap",
      ar: "مساعدة منزلية ورعاية مخصصة لذوي الاحتياجات الخاصة ومحدودي الحركة",
    },
    metaTitle: {
      en: "Disability Care Marrakech | Handicap Home Assistance",
      fr: "Aide Handicap Marrakech | Auxiliaire de Vie Domicile",
      ar: "رعاية ذوي الاحتياجات الخاصة مراكش | مرافق لذوي الهمم",
    },
    metaDescription: {
      en: "Home support for disabled individuals in Marrakech. Qualified nurses and caregivers for transfers, personal hygiene, and health monitoring.",
      fr: "Accompagnement au domicile des personnes en situation de handicap à Marrakech. Soins, transferts sécurisés et aide à la vie quotidienne.",
      ar: "دعم منزلي محترف لذوي الاحتياجات الخاصة في مراكش. ممرضون ومقدمو رعاية للمساعدة في الحركة والنظافة الشخصية والمتابعة الصحية اليومية.",
    },
    keywords: {
      en: [
        "disability care Marrakech",
        "home support for disability Marrakech",
        "caregiver for disabled adult Marrakech",
        "handicap assistance Marrakech",
      ],
      fr: [
        "aide handicap Marrakech",
        "garde malade handicap Marrakech",
        "assistance handicap à domicile",
        "auxiliaire de vie handicapé",
      ],
      ar: [
        "رعاية ذوي الاحتياجات الخاصة مراكش",
        "مرافق ذوي الهمم في مراكش",
        "مساعدة ذوي الإعاقة بالمنزل",
        "تمريض منزلي لذوي الاحتياجات الخاصة",
      ],
    },
    description: {
      en: "We offer professional, respectful home assistance for individuals living with physical, cognitive, or sensory disabilities. Our team coordinates daily care, assists with transfers, prevents immobility complications, and monitors general health.",
      fr: "Nous proposons une assistance à domicile respectueuse et sur mesure pour les personnes en situation de handicap moteur ou cognitif. Nous intervenons pour l'aide aux transferts, la toilette, et le suivi médical général.",
      ar: "نحن نقدم رعاية منزلية محترفة ومحترمة للأشخاص الذين يعيشون مع إعاقات حركية أو ذهنية. نساعد في الحركة، النظافة، وتجنب مضاعفات قلة الحركة.",
    },
    highlights: {
      en: [
        "Safe transfers using appropriate techniques and hoists",
        "Help with bathing, skin integrity checks, and personal care",
        "Support with stretching, mobility, and doctor visits",
        "Compassionate companionship promoting independence",
      ],
      fr: [
        "Transferts sécurisés limitant la fatigue et les risques",
        "Toilette complète, soins cutanés et prévention d'escarres",
        "Soutien à la mobilisation douce et accompagnement médical",
        "Présence attentive favorisant l'estime de soi et l'autonomie",
      ],
      ar: [
        "طرق انتقال وحركة آمنة تجنب المريض خطر السقوط",
        "مساعدة في الاستحمام وفحص سلامة الجلد لمنع القرح",
        "دعم في تمارين التمدد البسيطة وتسهيل زيارة الطبيب",
        "مرافقة إنسانية تهدف لتعزيز الثقة بالنفس والاستقلالية",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do you care for disabled children?",
          a: "Yes, we have nurses trained in pediatric nursing and special needs support for children.",
        },
      ],
      fr: [
        {
          q: "Accompagnez-vous des enfants en situation de handicap ?",
          a: "Oui, certains de nos infirmiers sont formés à la pédiatrie et à la prise en charge d'enfants en situation de handicap.",
        },
      ],
      ar: [
        {
          q: "هل تقدمون الرعاية للأطفال ذوي الاحتياجات الخاصة؟",
          a: "نعم، لدينا ممرضون مدربون على رعاية الأطفال من ذوي الاحتياجات الخاصة ودعمهم صحياً.",
        },
      ],
    },
  },

  "physiotherapy-at-home-marrakech": {
    slug: "physiotherapy-at-home-marrakech",
    areas: {
      en: [
        "Gueliz",
        "Hivernage",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
        "Semlalia",
      ],
      fr: [
        "Guéliz",
        "Hivernage",
        "Agdal",
        "Palmeraie",
        "Targa",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
        "Semlalia",
      ],
      ar: [
        "جليز",
        "الهيفرناج",
        "أكدال",
        "النخيل",
        "تاركة",
        "أملاكيس",
        "المعادن",
        "طريق أوريكا",
        "السملالية",
      ],
    },
    packs: [],
    shortTitle: { en: "Physiotherapy", fr: "Kinésithérapie", ar: "العلاج الطبيعي" },
    procedures: [],
    category: "service",
    title: {
      en: "Physiotherapy at Home in Marrakech",
      fr: "Kinésithérapie à Domicile à Marrakech",
      ar: "العلاج الطبيعي والترويض الطبي في المنزل بمراكش",
    },
    subtitle: {
      en: "In-Home Rehabilitation for Post-Surgery, Stroke, and Joint Replacements",
      fr: "Séances de rééducation physique à domicile après opération ou AVC",
      ar: "جلسات ترويض طبي منزلي بوصفة الطبيب بعد عمليات المفاصل والسكتة الدماغية",
    },
    metaTitle: {
      en: "Physiotherapy at Home Marrakech | Home Physio",
      fr: "Kinésithérapie à Domicile Marrakech | Kiné Domicile",
      ar: "ترويض طبي بالمنزل مراكش | علاج طبيعي منزلي",
    },
    metaDescription: {
      en: "Physiotherapy sessions at home in Marrakech, on prescription: rehabilitation for knee/hip replacements, stroke recovery, and mobility loss.",
      fr: "Séances de kinésithérapie à domicile à Marrakech, sur prescription. Rééducation après prothèse de hanche/genou, réadaptation post-AVC et reprise de la marche.",
      ar: "جلسات ترويض طبي في منزلك بمراكش بوصفة الطبيب. تأهيل بعد عمليات المفاصل والتعافي بعد السكتة الدماغية.",
    },
    keywords: {
      en: [
        "physiotherapy at home Marrakech",
        "knee rehabilitation Marrakech",
        "hip replacement rehabilitation Marrakech",
        "physiotherapist at home Marrakech",
      ],
      fr: [
        "kinésithérapie à domicile Marrakech",
        "rééducation genou Marrakech",
        "kiné prothèse hanche Marrakech",
        "kinésithérapeute à domicile",
      ],
      ar: [
        "ترويض طبي منزلي مراكش",
        "علاج طبيعي في المنزل بمراكش",
        "تأهيل الركبة بعد الجراحة مراكش",
        "أخصائي علاج طبيعي منزلي",
      ],
    },
    description: {
      en: "Sessions at home are carried out by a physiotherapist, on prescription. We connect you with qualified physiotherapists who bring rehabilitation equipment directly to your home or hotel. For post-fracture recovery, post-stroke motor training, and elderly gait stability.",
      fr: "Des séances réalisées par un kinésithérapeute, sur prescription. Nous coordonnons l'intervention de kinésithérapeutes à votre domicile ou à l'hôtel pour une rééducation fonctionnelle adaptée à votre rythme.",
      ar: "جلسات في البيت يقوم بها مروّض طبي، بوصفة الطبيب. ننسّق مع مروّضين طبيين لإحضار الأجهزة اللازمة إلى منزلك أو فندقك بمراكش.",
    },
    highlights: {
      en: [
        "Post-surgical joint mobilization (knee, hip, shoulder)",
        "Stroke and neurological motor rehabilitation",
        "Gait training, balance exercises, and reducing the risk of falls for seniors",
        "Tailored muscular strengthening programs",
      ],
      fr: [
        "Rééducation articulaire après prothèse (genou, hanche)",
        "Réadaptation motrice post-AVC et troubles neurologiques",
        "Travail de l'équilibre et de la marche chez la personne âgée",
        "Programmes personnalisés de renforcement musculaire",
      ],
      ar: [
        "تأهيل وحركة المفاصل بعد الجراحات (الركبة، الورك، الكتف)",
        "التأهيل الحركي والعصبي بعد السكتة الدماغية",
        "تدريب التوازن وتحسين المشي وتقليل خطر السقوط للمسنين",
        "برامج مخصصة لتقوية العضلات واستعادة مرونتها",
      ],
    },
    faqs: {
      en: [
        {
          q: "How many sessions are recommended per week?",
          a: "The frequency is determined by your physician's prescription, commonly ranging from 2 to 5 sessions per week depending on the complexity.",
        },
      ],
      fr: [
        {
          q: "Combien de séances faut-il faire par semaine ?",
          a: "Cela varie selon la prescription de votre médecin et l'objectif thérapeutique, généralement entre 2 et 5 séances par semaine.",
        },
      ],
      ar: [
        {
          q: "كم عدد الجلسات الموصى بها في الأسبوع؟",
          a: "يتم تحديد عدد الجلسات بناءً على وصفة الطبيب المعالج وحالتك الصحية، وعادة ما تتراوح بين 2 إلى 5 جلسات أسبوعياً.",
        },
      ],
    },
  },

  "postpartum-care-marrakech": {
    slug: "postpartum-care-marrakech",
    areas: {
      en: [
        "Targa",
        "Agdal",
        "Hivernage",
        "Gueliz",
        "Massira",
        "Palmeraie",
        "Route de l'Ourika",
        "M'hamid",
      ],
      fr: [
        "Targa",
        "Agdal",
        "Hivernage",
        "Guéliz",
        "Massira",
        "Palmeraie",
        "Route de l'Ourika",
        "M'hamid",
      ],
      ar: ["تاركة", "أكدال", "الهيفرناج", "جليز", "المسيرة", "النخيل", "طريق أوريكا", "المحاميد"],
    },
    packs: [],
    shortTitle: { en: "Postpartum care", fr: "Post-partum", ar: "رعاية ما بعد الولادة" },
    procedures: [],
    category: "service",
    title: {
      en: "Postpartum Care at Home in Marrakech",
      fr: "Soins Postpartum à Domicile à Marrakech",
      ar: "رعاية ما بعد الولادة بالمنزل في مراكش",
    },
    subtitle: {
      en: "Mother Recovery Support, Cesarean Healing, and Guidance After Delivery",
      fr: "Soutien à la maman après l'accouchement, suivi cicatrisation et conseils",
      ar: "دعم تعافي الأم، العناية بجرح الولادة القيصرية، وإرشادات ما بعد الولادة",
    },
    metaTitle: {
      en: "Postpartum Care Marrakech | Mother Recovery Support",
      fr: "Soins Postpartum Marrakech | Accompagnement Jeune Maman",
      ar: "رعاية بعد الولادة مراكش | تمريض منزلي للمرأة بعد الولادة",
    },
    metaDescription: {
      en: "Professional postpartum support at home in Marrakech. Mother care after delivery, cesarean incision dressing, health checks, and nurse support.",
      fr: "Soutien postpartum à domicile à Marrakech. Soins à la jeune maman, pansement césarienne, conseils allaitement et accompagnement par des infirmiers qualifiés.",
      ar: "دعم ورعاية متخصصة للأم بعد الولادة في المنزل بمراكش. العناية بجرح القيصرية، فحص الصحة العامة للأم، وإرشادات الرعاية الذاتية والرضاعة.",
    },
    keywords: {
      en: [
        "postpartum care Marrakech",
        "mother care after delivery Marrakech",
        "cesarean recovery care Marrakech",
        "nurse postpartum Marrakech",
      ],
      fr: [
        "soins post accouchement Marrakech",
        "soins postpartum Marrakech",
        "pansement césarienne à domicile",
        "suivi accouchement à domicile",
      ],
      ar: [
        "رعاية بعد الولادة بالمنزل مراكش",
        "تمريض النفاس بالمنزل في مراكش",
        "العناية بالأم بعد الولادة القيصرية",
        "متابعة صحة الأم بعد الولادة",
      ],
    },
    description: {
      en: "The weeks following childbirth are crucial for a mother's physical and mental healing. Our experienced nurses assist mothers with cesarean wound dressings, monitoring signs of infection/hemorrhage, breastfeeding guidance, and gentle emotional support to prevent postpartum fatigue.",
      fr: "Le retour à la maison après la maternité est une période délicate. Nos infirmières s'occupent du pansement de césarienne, de la surveillance clinique (tension, saignements, infection), et apportent des conseils précieux à la jeune maman.",
      ar: "تعد الأسابيع التالية للولادة بالغة الأهمية لتعافي الأم جسدياً ونفسياً. تقدم ممرضاتنا العناية بغيار جرح الولادة القيصرية، مراقبة علامات الالتهاب، وتقديم نصائح الرضاعة الطبيعية.",
    },
    highlights: {
      en: [
        "Cesarean incision check and sterile dressing changes",
        "Monitoring of blood pressure, temperature, and uterine contraction",
        "Breastfeeding coaching and latching support",
        "Early detection of postpartum depression or infection warning signs",
      ],
      fr: [
        "Surveillance et réfection stérile du pansement de césarienne",
        "Contrôle des constantes (tension, température, lochies)",
        "Conseils pour l'allaitement maternel et l'engorgement",
        "Prévention du baby blues et soutien émotionnel de la maman",
      ],
      ar: [
        "متابعة جرح الولادة القيصرية وتغيير الضمادات بطرق معقمة",
        "مراقبة ضغط الدم، الحرارة، والتعافي الجسدي للأم",
        "إرشادات ودعم الرضاعة الطبيعية وتخفيف آلام احتقان الثدي",
        "الكشف المبكر عن علامات اكتئاب ما بعد الولادة أو حمى النفاس",
      ],
    },
    faqs: {
      en: [
        {
          q: "When should postpartum nursing visits begin?",
          a: "Visits usually start the day after hospital discharge, especially if you had a cesarean section that requires regular dressing changes.",
        },
      ],
      fr: [
        {
          q: "Quand doivent commencer les visites postpartum ?",
          a: "Dès le lendemain du retour à la maison, surtout en cas de césarienne nécessitant des soins de pansement réguliers.",
        },
      ],
      ar: [
        {
          q: "متى يجب أن تبدأ زيارات التمريض بعد الولادة؟",
          a: "تبدأ الزيارات عادةً في اليوم التالي للخروج من المستشفى، خاصةً في حالة الولادة القيصرية التي تحتاج إلى غيارات دورية معقمة.",
        },
      ],
    },
  },

  "newborn-care-marrakech": {
    slug: "newborn-care-marrakech",
    areas: {
      en: [
        "Targa",
        "Agdal",
        "Hivernage",
        "Gueliz",
        "Massira",
        "M'hamid",
        "Route de l'Ourika",
        "Palmeraie",
      ],
      fr: [
        "Targa",
        "Agdal",
        "Hivernage",
        "Guéliz",
        "Massira",
        "M'hamid",
        "Route de l'Ourika",
        "Palmeraie",
      ],
      ar: ["تاركة", "أكدال", "الهيفرناج", "جليز", "المسيرة", "المحاميد", "طريق أوريكا", "النخيل"],
    },
    packs: [],
    shortTitle: { en: "Newborn care", fr: "Nouveau-né", ar: "رعاية المولود" },
    procedures: [],
    category: "service",
    title: {
      en: "Newborn Care at Home in Marrakech",
      fr: "Soins du Nouveau-Né à Domicile",
      ar: "رعاية حديثي الولادة بالمنزل في مراكش",
    },
    subtitle: {
      en: "Baby Monitoring, Umbilical Cord Care, and Expert Guidance for Parents",
      fr: "Suivi du bébé, soins du cordon ombilical et conseils aux parents",
      ar: "مراقبة الرضيع، العناية بالحبل السري، وإرشادات الخبراء للوالدين",
    },
    metaTitle: {
      en: "Newborn Care Marrakech | Baby Home Nursing Support",
      fr: "Soins Bébé Marrakech | Garde de nuit nouveau-né",
      ar: "رعاية حديثي الولادة مراكش | ممرضة أطفال منزلية",
    },
    metaDescription: {
      en: "Professional newborn nursing care at home in Marrakech. Umbilical cord care, weight checks, infant jaundice monitoring, and newborn assistance.",
      fr: "Soins du nouveau-né à domicile à Marrakech. Soins du cordon, contrôle de poids, surveillance de la jaunisse et conseils de puériculture.",
      ar: "رعاية تمريضية لحديثي الولادة بالمنزل في مراكش. العناية بالحبل السري، متابعة الوزن، مراقبة اليرقان (الصفار)، ومساعدة الوالدين الجدد.",
    },
    keywords: {
      en: [
        "newborn care Marrakech",
        "newborn nurse Marrakech",
        "baby care at home Marrakech",
        "newborn assistance Marrakech",
      ],
      fr: [
        "soins bébé Marrakech",
        "infirmier bébé Marrakech",
        "nurse de nuit bébé Marrakech",
        "soins cordon ombilical",
      ],
      ar: [
        "رعاية رضيع منزلي مراكش",
        "ممرضة أطفال حديثي الولادة",
        "العناية بالرضع في المنزل بمراكش",
        "متابعة حديثي الولادة بالمنزل",
      ],
    },
    description: {
      en: "Our nurses assist parents with newborn care: umbilical cord care, infant weight monitoring, jaundice screening (visual check), hygiene instruction, and healthy sleep routines.",
      fr: "Nos infirmiers accompagnent les parents : soins du cordon, surveillance du poids et de la jaunisse, conseils pour le bain, les coliques et le rythme de sommeil.",
      ar: "تساعد ممرضاتنا في رعاية الأطفال حديثي الولادة: نظافة ورعاية السرة، وتتبع الوزن، ومراقبة اليرقان.",
    },
    highlights: {
      en: [
        "Umbilical cord cleaning and infection prevention",
        "Neonatal weight progress monitoring",
        "Infant bathing, skincare, and hygiene education",
        "Advice on colics management and baby sleep environment",
      ],
      fr: [
        "Désinfection et soins du cordon ombilical",
        "Suivi régulier du poids du bébé",
        "Apprentissage du bain et des soins d'hygiène du nourrisson",
        "Conseils pour gérer les coliques et optimiser le sommeil",
      ],
      ar: [
        "تنظيف الحبل السري وتعقيمه لمنع أي التهاب",
        "متابعة دقيقة لزيادة ووزن الطفل الرضيع",
        "تعليم الوالدين كيفية الاستحمام والعناية ببشرة الرضيع",
        "تقديم نصائح حول التعامل مع مغص الرضع وتنظيم النوم",
      ],
    },
    faqs: {
      en: [
        {
          q: "Do you offer night nurses for newborns?",
          a: "Yes, we provide night nurse services to assist with feeding and settling the baby, allowing parents to get critical sleep.",
        },
      ],
      fr: [
        {
          q: "Proposez-vous des gardes de nuit pour s'occuper de bébé ?",
          a: "Oui, nos nurses de nuit veillent sur votre nouveau-né et gèrent les biberons ou réveils pour que les parents puissent se reposer.",
        },
      ],
      ar: [
        {
          q: "هل توفرون ممرضات للمبيت مع الرضع ليلاً؟",
          a: "نعم، نحن نوفر ممرضات أطفال ليلاً للإشراف على الرضاعة وتهدئة الطفل، مما يسمح للوالدين بالحصول على قسط كافٍ من النوم.",
        },
      ],
    },
  },

  "chronic-disease-care-marrakech": {
    slug: "chronic-disease-care-marrakech",
    areas: {
      en: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Gueliz",
        "Agdal",
        "Menara",
        "Sidi Youssef Ben Ali",
        "Hivernage",
        "M'hamid",
      ],
      fr: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Guéliz",
        "Agdal",
        "Ménara",
        "Sidi Youssef Ben Ali",
        "Hivernage",
        "M'hamid",
      ],
      ar: [
        "المسيرة",
        "الداوديات",
        "تاركة",
        "جليز",
        "أكدال",
        "المنارة",
        "سيدي يوسف بن علي",
        "الهيفرناج",
        "المحاميد",
      ],
    },
    packs: ["essential", "suivi", "intensif", "vip"],
    shortTitle: { en: "Chronic care", fr: "Maladies chroniques", ar: "الأمراض المزمنة" },
    procedures: ["glucose-insulin", "cardio-monitoring"],
    category: "service",
    title: {
      en: "Chronic Disease Management at Home",
      fr: "Suivi des Maladies Chroniques à Domicile",
      ar: "متابعة الأمراض المزمنة بالمنزل في مراكش",
    },
    subtitle: {
      en: "Regular Nursing Supervision for Diabetes, Hypertension, and Heart Conditions",
      fr: "Suivi infirmier régulier (diabète, hypertension, insuffisance cardiaque)",
      ar: "مراقبة تمريضية دورية لمرضى السكري، ضغط الدم، وقصور القلب",
    },
    metaTitle: {
      en: "Chronic Disease Care Marrakech | Home Health Monitoring",
      fr: "Suivi Maladies Chroniques Marrakech | Soins Chroniques",
      ar: "متابعة أمراض مزمنة مراكش | تمريض منزلي دوري",
    },
    metaDescription: {
      en: "Regular nurse visits in Marrakech for blood pressure, blood sugar and vital signs checks, with a written summary every week for the doctor.",
      fr: "Visites infirmières régulières à Marrakech pour contrôler la tension, la glycémie et les constantes, avec une synthèse écrite chaque semaine pour le médecin.",
      ar: "زيارات تمريضية منتظمة في مراكش لقياس الضغط والسكر والعلامات الحيوية، مع ملخص مكتوب كل أسبوع للطبيب.",
    },
    keywords: {
      en: [
        "chronic care Marrakech",
        "suivi maladies chroniques Marrakech",
        "diabetes nurse at home Marrakech",
        "blood pressure monitoring Marrakech",
      ],
      fr: [
        "chronic care Marrakech",
        "suivi maladies chroniques Marrakech",
        "suivi diabète domicile Marrakech",
        "contrôle tension à domicile",
      ],
      ar: [
        "متابعة الأمراض المزمنة مراكش",
        "ممرض لمرضى السكري بمراكش",
        "مراقبة ضغط الدم بالمنزل مراكش",
        "رعاية الأمراض المزمنة بالمنزل",
      ],
    },
    description: {
      en: "Managing chronic illnesses requires consistency. Our home nursing service keeps care on track with regular vital monitoring, diabetes checks, cardiac parameters tracking, medication compliance, and immediate alert to the physician if anything changes.",
      fr: "Les pathologies chroniques nécessitent une surveillance régulière pour éviter les crises. Nos infirmiers effectuent des bilans réguliers (tension, glycémie, poids pour insuffisance cardiaque) et vérifient l'adéquation du traitement.",
      ar: "تتطلب الأمراض المزمنة التزاماً ومتابعة دقيقة. يساعد تمريضنا المنزلي على إبقاء المرضى في حالة مستقرة عبر قياس السكر والضغط، وفحص الوزن لمريض القلب، مع ملخص مكتوب كل أسبوع للطبيب.",
    },
    highlights: {
      en: [
        "Regular capillary blood glucose check and insulin assistance (on prescription)",
        "Accurate blood pressure and pulse rate tracking",
        "Medication organization and reminders",
        "Written summary every week for the family and the doctor, and immediate alert if anything changes",
      ],
      fr: [
        "Contrôle régulier de la glycémie et aide aux injections d'insuline (sur prescription)",
        "Suivi de la pression artérielle et du rythme cardiaque",
        "Organisation et rappel des médicaments",
        "Synthèse écrite chaque semaine pour la famille et le médecin, et alerte immédiate en cas d'anomalie",
      ],
      ar: [
        "فحص سكر الدم الشعيري بانتظام والمساعدة في حقن الأنسولين بوصفة طبية",
        "متابعة ضغط الدم ومعدل نبضات القلب",
        "تنظيم الأدوية والتذكير بمواعيدها",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب، وتنبيه فوري عند أي خلل",
      ],
    },
    faqs: {
      en: [
        {
          q: "How can I set up a chronic care program?",
          a: "During our initial consultation, we design a regular schedule (e.g., weekly or multiple times a week) aligned with your doctor's protocols.",
        },
      ],
      fr: [
        {
          q: "Comment mettre en place un suivi chronique ?",
          a: "Après une évaluation initiale, nous définissons avec vous le rythme de passage (ex: hebdomadaire) selon les consignes de votre médecin.",
        },
      ],
      ar: [
        {
          q: "كيف يمكنني إعداد برنامج لمتابعة مرض مزمن بالمنزل؟",
          a: "خلال الاستشارة الأولى، نقوم بتحديد جدول زيارات دوري (مثلاً أسبوعياً) يطابق توجيهات طبيبك المعالج وبروتوكوله الطبي.",
        },
      ],
    },
  },

  "night-care-marrakech": {
    slug: "night-care-marrakech",
    areas: {
      en: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Gueliz",
        "Targa",
        "Route de l'Ourika",
        "Amelkis",
        "Bab Atlas",
      ],
      fr: [
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Guéliz",
        "Targa",
        "Route de l'Ourika",
        "Amelkis",
        "Bab Atlas",
      ],
      ar: ["الهيفرناج", "النخيل", "أكدال", "جليز", "تاركة", "طريق أوريكا", "أملاكيس", "باب أطلس"],
    },
    packs: [],
    shortTitle: { en: "Night care", fr: "Garde de nuit", ar: "الرعاية الليلية" },
    procedures: [],
    category: "service",
    title: {
      en: "Night Care & Overnight Nurse Services",
      fr: "Garde Malade de Nuit à Marrakech",
      ar: "ممرض منزلي ليلي ومناوبات ليلية بمراكش",
    },
    subtitle: {
      en: "Overnight Nursing, Sleep Supervision, and Night Respite for Families",
      fr: "Surveillance nocturne, soins infirmiers et relais de nuit pour les proches",
      ar: "رعاية تمريضية ليلية، إشراف أثناء النوم، ومساعدة ليلية للعائلات",
    },
    metaTitle: {
      en: "Night Care Services Marrakech | Overnight Nurse",
      fr: "Garde Malade de Nuit Marrakech | Surveillance Nocturne",
      ar: "رعاية ليلية مراكش | ممرض مبيت منزلي",
    },
    metaDescription: {
      en: "Need overnight medical supervision in Marrakech? Book a night caregiver or nurse for elderly care, post-surgery monitoring, or Alzheimer's safety.",
      fr: "Besoin d'une garde de nuit médicale à Marrakech ? Réservez un infirmier ou garde-malade pour personnes âgées ou convalescence post-opératoire.",
      ar: "هل تحتاج إلى مراقبة طبية ليلية بمراكش؟ احجز ممرضًا أو مرافقًا ليلية لرعاية كبار السن، متابعة ما بعد الجراحة، أو لمرضى الزهايمر.",
    },
    keywords: {
      en: [
        "garde malade nuit Marrakech",
        "night caregiver Marrakech",
        "overnight nurse Marrakech",
        "night nurse for elderly Marrakech",
      ],
      fr: [
        "garde malade nuit Marrakech",
        "garde de nuit malade Marrakech",
        "infirmière de nuit Marrakech",
        "garde nuit senior Marrakech",
      ],
      ar: [
        "جليس ليل للمريض مراكش",
        "ممرض منزلي ليلي بمراكش",
        "ممرض للمبيت مع المريض",
        "رعاية ليلية للمسنين مراكش",
      ],
    },
    description: {
      en: "Get peaceful nights knowing your loved one is safe. Our night nursing services provide clinical oversight, assist with night toileting, administer evening/night medications, reduce the risk of falls, and monitor patients with dementia or sleep disturbances.",
      fr: "Passez des nuits sereines en confiant votre proche à un professionnel. Nos gardes de nuit assurent la surveillance clinique, l'aide à la miction nocturne, la gestion de l'angoisse et la sécurité des patients désorientés.",
      ar: "احصل على نوم هادئ ومريح وأنت مطمئن على سلامة مريضك. توفر خدمات الرعاية الليلية لدينا ممرضين مؤهلين لمتابعة الحالة الطبية للمريض وتلبية احتياجاته ليلاً.",
    },
    highlights: {
      en: [
        "Clinical supervision throughout the night (8 to 12 hours)",
        "Assistance with safe night-time toileting and position changes",
        "Evening/night medication administration under protocol",
        "Immediate alert and coordination in case of clinical change",
      ],
      fr: [
        "Présence clinique active et continue toute la nuit (8h à 12h)",
        "Aide sécurisée pour se lever la nuit et réduction du risque de chute",
        "Administration des traitements du soir et de nuit",
        "Alerte immédiate en cas de changement",
      ],
      ar: [
        "إشراف ومراقبة طبية مستمرة طوال الليل (من 8 إلى 12 ساعة)",
        "مساعدة آمنة في الذهاب للمرحاض ليلاً وتغيير وضعية النوم",
        "إعطاء أدوية المساء والليل بدقة متناهية وطبقاً للتعليمات",
        "تنبيه العائلة والطبيب عند أي تغيير",
      ],
    },
    faqs: {
      en: [
        {
          q: "What are the standard hours for night care?",
          a: "Standard shifts are usually from 8:00 PM to 8:00 AM, but hours can be adapted to the family's schedule.",
        },
      ],
      fr: [
        {
          q: "Quelles sont les heures habituelles d'une garde de nuit ?",
          a: "Généralement de 20h00 à 8h00 du matin, mais la plage horaire peut être adaptée selon vos besoins familiaux.",
        },
      ],
      ar: [
        {
          q: "ما هي الساعات المعتادة للرعاية الليلية؟",
          a: "تكون المناوبة الليلية عادة من الساعة 8:00 مساءً حتى 8:00 صباحاً، ويمكن تعديل الساعات لتناسب ظروف العائلة.",
        },
      ],
    },
  },

  "medical-assistance-tourists-marrakech": {
    slug: "medical-assistance-tourists-marrakech",
    areas: {
      en: [
        "Medina",
        "Kasbah",
        "Gueliz",
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Prestigia",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
      ],
      fr: [
        "Médina",
        "Kasbah",
        "Guéliz",
        "Hivernage",
        "Palmeraie",
        "Agdal",
        "Prestigia",
        "Amelkis",
        "Al Maaden",
        "Route de l'Ourika",
      ],
      ar: [
        "المدينة العتيقة",
        "القصبة",
        "جليز",
        "الهيفرناج",
        "النخيل",
        "أكدال",
        "برستيجيا",
        "أملاكيس",
        "المعادن",
        "طريق أوريكا",
      ],
    },
    packs: [],
    shortTitle: { en: "Tourist assistance", fr: "Assistance touristes", ar: "مساعدة السياح" },
    procedures: ["standard-nursing-visit", "im-injection"],
    category: "service",
    title: {
      en: "Medical Assistance for Tourists in Marrakech",
      fr: "Assistance Médicale pour Touristes à Marrakech",
      ar: "المساعدة الطبية للسياح في مراكش",
    },
    subtitle: {
      en: "English-Speaking Nurses & Doctor Coordination for Visitors",
      fr: "Soins infirmiers et coordination médicale à votre hôtel ou riad",
      ar: "ممرضون يتحدثون الإنجليزية وتنسيق طبي للزوار في الفنادق والرياضات",
    },
    metaTitle: {
      en: "Medical Assistance Tourists Marrakech | Hotel Nurse Visit",
      fr: "Assistance Médicale Touriste Marrakech | Infirmier Riad",
      ar: "مساعدة طبية للسياح مراكش | ممرض فندق مراكش",
    },
    metaDescription: {
      en: "Medical assistance for tourists in Marrakech: English-speaking nurses visit your hotel or riad for dressings, injections and IV hydration, on prescription.",
      fr: "Assistance médicale pour touristes à Marrakech : infirmier à votre hôtel ou riad pour pansements, injections et réhydratation, sur prescription.",
      ar: "مساعدة طبية للسياح في مراكش: ممرض مؤهل يتحدث الإنجليزية يزورك في الفندق أو الرياض لغيار الجروح والحقن وتعويض السوائل، بوصفة طبية.",
    },
    keywords: {
      en: [
        "medical assistance tourists Marrakech",
        "nurse for tourists Marrakech",
        "English speaking nurse Marrakech",
        "nurse visit hotel Marrakech",
      ],
      fr: [
        "medical assistance tourists Marrakech",
        "soins infirmier touriste Marrakech",
        "infirmier hotel Marrakech",
        "infirmier parlant anglais Marrakech",
      ],
      ar: [
        "مساعدة طبية للسياح في مراكش",
        "ممرض للسياح بمراكش",
        "ممرض فندق في مراكش",
        "تركيب محاليل الترطيب في الفندق",
      ],
    },
    description: {
      en: "Don't let illness disrupt your stay in Marrakech. If you experience travel sickness, dehydration, minor injuries, or need post-op follow-up while staying at a hotel, villa, or riad, our English-speaking nurses visit you directly for prescribed care.",
      fr: "Ne laissez pas la maladie gâcher votre séjour. En cas de déshydratation, intoxication alimentaire, blessures légères ou besoin de soins continus pendant votre séjour à Marrakech, nos infirmiers interviennent directement dans votre hôtel ou riad.",
      ar: "لا تدع الوعكة الصحية تفسد إقامتك في مراكش. إذا شعرت بالجفاف، النزلات المعوية، التسمم الغذائي، أو احتجت لغيار على جرح جراحي خلال إقامتك بالفندق، فإن طاقمنا ينتقل إليك مباشرة.",
    },
    highlights: {
      en: [
        "Nursing visits directly to your hotel room or riad",
        "IV hydration on prescription",
        "Nurses speaking English, French, and Arabic",
        "Coordination and referrals to English-speaking local doctors",
      ],
      fr: [
        "Visite infirmière directement en chambre d'hôtel ou riad",
        "Perfusion de réhydratation, sur prescription",
        "Infirmiers parlant français, anglais et arabe",
        "Liaison et prise de rendez-vous avec des médecins locaux bilingues",
      ],
      ar: [
        "زيارات تمريضية مباشرة إلى غرفتك بالفندق أو الرياض",
        "تركيب محاليل الترطيب بوصفة طبية",
        "ممرضون يتحدثون الإنجليزية والفرنسية والعربية",
        "تنسيق وتسهيل الكشف مع أطباء محليين يتحدثون لغتك",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can you provide medical invoices for travel insurance reimbursement?",
          a: "We issue a detailed invoice for each visit. We are not affiliated with AMO, CNSS or any insurer; reimbursement depends on your cover.",
        },
      ],
      fr: [
        {
          q: "Fournissez-vous des factures pour mon assurance voyage ?",
          a: "Nous délivrons une facture détaillée pour chaque visite. Nous ne sommes affiliés ni à l'AMO, ni à la CNSS, ni à aucune assurance ; le remboursement dépend de votre couverture.",
        },
      ],
      ar: [
        {
          q: "هل تقدمون فواتير طبية لتقديمها لشركة التأمين على السفر؟",
          a: "نسلّمك فاتورة مفصّلة عن كل زيارة. لسنا متعاقدين مع أي صندوق للتأمين الصحي، والتعويض حسب تغطيتك.",
        },
      ],
    },
  },

  "diabetes-care-marrakech": {
    slug: "diabetes-care-marrakech",
    areas: {
      en: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Gueliz",
        "Agdal",
        "Menara",
        "Sidi Youssef Ben Ali",
        "M'hamid",
        "Hivernage",
      ],
      fr: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Guéliz",
        "Agdal",
        "Ménara",
        "Sidi Youssef Ben Ali",
        "M'hamid",
        "Hivernage",
      ],
      ar: [
        "المسيرة",
        "الداوديات",
        "تاركة",
        "جليز",
        "أكدال",
        "المنارة",
        "سيدي يوسف بن علي",
        "المحاميد",
        "الهيفرناج",
      ],
    },
    packs: [],
    shortTitle: { en: "Diabetes care", fr: "Diabète", ar: "رعاية السكري" },
    procedures: ["glucose-insulin"],
    category: "condition",
    title: {
      en: "Diabetes Home Care & Monitoring in Marrakech",
      fr: "Prise en Charge et Suivi du Diabète à Domicile",
      ar: "رعاية مرضى السكري في المنزل بمراكش",
    },
    subtitle: {
      en: "Professional Blood Sugar Checks, Insulin Injection, and Wound Prevention",
      fr: "Contrôle de la glycémie, injections d'insuline et prévention des plaies",
      ar: "فحص سكر الدم، إعطاء حقن الأنسولين، والوقاية من الجروح والقدم السكري",
    },
    metaTitle: {
      en: "Diabetes Care Marrakech | Diabetes Home Nursing",
      fr: "Suivi Diabète Marrakech | Soins Diabétique Domicile",
      ar: "رعاية السكري مراكش | تمريض منزلي لمرضى السكري",
    },
    metaDescription: {
      en: "Home nursing for diabetes in Marrakech: blood sugar monitoring, insulin injections on prescription, diabetic foot checks. Written summary every week.",
      fr: "Soins infirmiers à domicile pour patients diabétiques à Marrakech. Contrôle glycémique, injections d'insuline sur ordonnance et soin du pied diabétique.",
      ar: "تمريض منزلي لمرضى السكري في مراكش. مراقبة نسبة السكر، إعطاء الأنسولين بوصفة طبية، والعناية بالقدم السكري.",
    },
    keywords: {
      en: [
        "Diabetes Care Marrakech",
        "diabetic foot care Marrakech",
        "home insulin injection Marrakech",
        "diabetes nurse Marrakech",
      ],
      fr: [
        "soins diabète Marrakech",
        "pied diabétique soins domicile",
        "injection insuline domicile Marrakech",
        "infirmier diabétologue à domicile",
      ],
      ar: [
        "رعاية السكري مراكش",
        "العناية بالقدم السكري بالمنزل",
        "حقن الأنسولين في المنزل مراكش",
        "متابعة السكر المنزلي بمراكش",
      ],
    },
    description: {
      en: "Living with diabetes requires careful management to avoid long-term complications. Our home nurses assist with regular capillary tests, insulin administration on prescription, diabetic foot monitoring, dietary reminders, and patient education on hypoglycemia and hyperglycemia signs.",
      fr: "Le diabète exige un suivi régulier rigoureux. Nos infirmiers prennent en charge la surveillance glycémique, l'administration d'insuline sur ordonnance, l'inspection préventive des pieds et l'éducation thérapeutique du patient.",
      ar: "يتطلب العيش مع السكري متابعة منتظمة لمنع المضاعفات. يساعد ممرضونا في فحص السكر، وإعطاء الأنسولين بوصفة طبية، وفحص وعناية القدم السكري.",
    },
    highlights: {
      en: [
        "Capillary blood glucose tracking and logbook management",
        "Insulin administration via pens or syringes under prescription",
        "Diabetic foot checks and ulcer prevention",
        "Guidance on hypo/hyperglycemia alert signs",
      ],
      fr: [
        "Suivi glycémique régulier et tenue du carnet de surveillance",
        "Administration d'insuline sous ordonnance (stylos ou seringues)",
        "Contrôle du pied diabétique et prévention des ulcères",
        "Éducation sur la reconnaissance des signes de malaise (hypo/hyper)",
      ],
      ar: [
        "متابعة مستمرة لنسبة السكر وتسجيلها بانتظام",
        "إعطاء الأنسولين بوصفة طبية بالحقن أو الأقلام",
        "فحص القدم السكري والوقاية من القروح",
        "توعية المريض بكيفية رصد والتعامل مع حالات هبوط أو ارتفاع السكر",
      ],
    },
    faqs: {
      en: [
        {
          q: "Can you care for a diabetic foot wound at home?",
          a: "We clean and dress diabetic foot wounds using sterile technique, and we alert your doctor immediately if the wound needs medical review.",
        },
      ],
      fr: [
        {
          q: "Prenez-vous en charge les plaies du pied diabétique ?",
          a: "Nous nettoyons et pansons les plaies du pied diabétique en conditions stériles, et alertons immédiatement votre médecin si la plaie nécessite un avis médical.",
        },
      ],
      ar: [
        {
          q: "هل يمكنكم العناية بجرح القدم السكري في المنزل؟",
          a: "ننظف ونضمّد جروح القدم السكري بتقنية معقمة، وننبّه طبيبك فوراً إذا كان الجرح يحتاج إلى تقييم طبي.",
        },
      ],
    },
  },

  "hypertension-care-marrakech": {
    slug: "hypertension-care-marrakech",
    areas: {
      en: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Gueliz",
        "Agdal",
        "Menara",
        "Sidi Youssef Ben Ali",
        "M'hamid",
      ],
      fr: [
        "Massira",
        "Daoudiate",
        "Targa",
        "Guéliz",
        "Agdal",
        "Ménara",
        "Sidi Youssef Ben Ali",
        "M'hamid",
      ],
      ar: [
        "المسيرة",
        "الداوديات",
        "تاركة",
        "جليز",
        "أكدال",
        "المنارة",
        "سيدي يوسف بن علي",
        "المحاميد",
      ],
    },
    packs: [],
    shortTitle: { en: "Hypertension", fr: "Hypertension", ar: "ضغط الدم" },
    procedures: ["cardio-monitoring", "standard-nursing-visit"],
    category: "condition",
    title: {
      en: "Hypertension Monitoring & Care at Home",
      fr: "Suivi de l'Hypertension Artérielle à Domicile",
      ar: "متابعة ارتفاع ضغط الدم بالمنزل في مراكش",
    },
    subtitle: {
      en: "Blood Pressure Checks, Treatment Verification, and Cardiovascular Monitoring",
      fr: "Contrôle tensionnel régulier, observance et prévention cardiovasculaire",
      ar: "قياس ضغط الدم الدوري، التحقق من الأدوية، والوقاية من أمراض القلب",
    },
    metaTitle: {
      en: "Hypertension Care Marrakech | Blood Pressure Monitoring",
      fr: "Suivi Hypertension Marrakech | Tension à Domicile",
      ar: "علاج ضغط الدم مراكش | قياس ضغط الدم في المنزل",
    },
    metaDescription: {
      en: "Home monitoring for hypertension in Marrakech: regular blood pressure checks and medication tracking, with a written summary every week for the doctor.",
      fr: "Suivi de l'hypertension artérielle à domicile à Marrakech. Contrôles réguliers de la tension, suivi médical et synthèse écrite chaque semaine pour le médecin.",
      ar: "متابعة منزلية لارتفاع ضغط الدم في مراكش. قياس منتظم للضغط، تتبع الأدوية، وملخص مكتوب كل أسبوع للطبيب.",
    },
    keywords: {
      en: [
        "Hypertension Monitoring Marrakech",
        "blood pressure check home Marrakech",
        "cardiovascular home monitoring",
        "hypertension nurse Marrakech",
      ],
      fr: [
        "suivi hypertension Marrakech",
        "tension artérielle domicile Marrakech",
        "mesure tension à domicile",
        "contrôle tensionnel régulier",
      ],
      ar: [
        "متابعة ضغط الدم مراكش",
        "قياس الضغط في المنزل بمراكش",
        "جهاز قياس ضغط الدم منزلي",
        "مراقبة صحة القلب بالمنزل",
      ],
    },
    description: {
      en: "Hypertension often goes unnoticed and requires regular tracking. Our nurses check your blood pressure at home, help you keep up with your medication, explain potential side effects, and help patients follow lifestyle recommendations.",
      fr: "L'hypertension demande un suivi rigoureux. Nos infirmiers mesurent la tension à domicile sans le stress du cabinet médical, et veillent à la bonne prise des médicaments.",
      ar: "ارتفاع ضغط الدم لا يُلاحظ في العادة ويتطلب مراقبة منتظمة. يقدم ممرضونا قياساً دورياً ومريحاً لضغط الدم في منزلك، مع التأكد من تناول أدوية الضغط في مواعيدها.",
    },
    highlights: {
      en: [
        "Regular resting blood pressure measurements using clinical monitors",
        "Pulse and cardiac rhythm tracking",
        "Medication education and reminders",
        "Lifestyle and dietary habit tracking (low salt advice)",
      ],
      fr: [
        "Prise de tension au repos avec tensiomètre professionnel homologué",
        "Suivi du pouls et détection d'éventuelles arythmies",
        "Rappels réguliers et éducation sur le traitement antihypertenseur",
        "Conseils hygiéno-diététiques adaptés (régime hyposodé)",
      ],
      ar: [
        "قياس ضغط الدم أثناء الراحة بأجهزة قياس مناسبة ودقيقة",
        "متابعة معدل النبض ورصد أي اضطراب في ضربات القلب",
        "توعية المريض بأدوية الضغط وأهمية الالتزام بها",
        "نصائح وإرشادات حول نمط الحياة والغذاء الصحي (تقليل الملح)",
      ],
    },
    faqs: {
      en: [
        {
          q: "What should I do if my blood pressure remains high?",
          a: "Our nurses record your readings and immediately alert your physician if values exceed safe parameters.",
        },
      ],
      fr: [
        {
          q: "Que se passe-t-il si ma tension reste élevée lors de la visite ?",
          a: "Nos infirmiers consignent les valeurs et contactent immédiatement votre médecin traitant si les chiffres dépassent les seuils critiques.",
        },
      ],
      ar: [
        {
          q: "ماذا أفعل إذا ظل قياس ضغط دمي مرتفعاً؟",
          a: "يقوم ممرضونا بتسجيل قياساتك وإبلاغ طبيبك المعالج على الفور إذا تجاوزت القراءات المعدلات الآمنة المحددة لك.",
        },
      ],
    },
  },

  "bedridden-patient-care-marrakech": {
    slug: "bedridden-patient-care-marrakech",
    areas: {
      en: [
        "Targa",
        "Massira",
        "Daoudiate",
        "Agdal",
        "Gueliz",
        "Hivernage",
        "Palmeraie",
        "Sidi Youssef Ben Ali",
      ],
      fr: [
        "Targa",
        "Massira",
        "Daoudiate",
        "Agdal",
        "Guéliz",
        "Hivernage",
        "Palmeraie",
        "Sidi Youssef Ben Ali",
      ],
      ar: [
        "تاركة",
        "المسيرة",
        "الداوديات",
        "أكدال",
        "جليز",
        "الهيفرناج",
        "النخيل",
        "سيدي يوسف بن علي",
      ],
    },
    packs: [],
    shortTitle: { en: "Bedridden care", fr: "Patient alité", ar: "رعاية طريح الفراش" },
    image:
      "/images/bedridden-patient-care/nurse-assisting-bedridden-patient-marrakech-sanadcare.avif",
    imageAlt: {
      en: "Sanad Care nurse assisting a bedridden elderly patient during home care in Marrakech",
      fr: "Infirmière Sanad Care accompagnant un patient âgé alité lors de soins à domicile à Marrakech",
      ar: "ممرضة من سند كير تساعد مريضاً مسناً طريح الفراش أثناء الرعاية المنزلية في مراكش",
    },
    procedures: ["standard-nursing-visit", "simple-dressing"],
    category: "condition",
    title: {
      en: "Bedridden Patient Care at Home in Marrakech",
      fr: "Soins aux Patients Alités à Domicile",
      ar: "رعاية المرضى طريحي الفراش بالمنزل بمراكش",
    },
    subtitle: {
      en: "Complication Prevention, Position Turning, and Dignified Daily Hygiene",
      fr: "Prévention des complications de l'alitement, toilette au lit et mobilisation",
      ar: "الوقاية من مضاعفات الاستلقاء الطويل، النظافة الشخصية بالسرير، وتغيير الوضعيات",
    },
    metaTitle: {
      en: "Bedridden Care Marrakech | Bedbound Patient Nursing",
      fr: "Soins Patient Alité Marrakech | Garde Malade Lit",
      ar: "رعاية المريض طريح الفراش مراكش | تمريض منزلي للمريض المقعد",
    },
    metaDescription: {
      en: "Get professional nursing care for bedridden patients in Marrakech. Prevention of bedsores, position changing, bathing at bed, and respiratory care.",
      fr: "Soins professionnels pour patients alités à Marrakech. Toilette complète au lit, prévention des escarres et mobilisation par nos infirmiers.",
      ar: "احصل على رعاية تمريضية محترفة للمرضى طريحي الفراش بمراكش. الوقاية من قرح الفراش، تغيير وضعية الاستلقاء، الاستحمام في السرير.",
    },
    keywords: {
      en: [
        "Bedridden Patient Care Marrakech",
        "bedsore prevention home care",
        "bedbound patient hygiene",
        "home nurse bedridden Marrakech",
      ],
      fr: [
        "soins patient alité Marrakech",
        "toilette au lit infirmier Marrakech",
        "prévention escarres domicile",
        "garde malade alité Marrakech",
      ],
      ar: [
        "رعاية طريح الفراش مراكش",
        "الوقاية من قرح الفراش بالمنزل",
        "الاستحمام في السرير للمريض",
        "تمريض منزلي للمريض المقعد بمراكش",
      ],
    },
    description: {
      en: "Long-term confinement to bed poses severe health risks, including pressure ulcers, joint stiffness, and lung congestion. Our qualified nurses manage bedbound patients with regular position changes, dignified full-bed baths, skin hydration, joint mobilization, and respiratory monitoring.",
      fr: "L'alitement prolongé comporte des risques majeurs : escarres, raideurs articulaires, encombrement pulmonaire. Nos infirmiers assurent des soins rigoureux : toilette complète au lit, changements de position réguliers, hydratation de la peau.",
      ar: "يمثل الاستلقاء الطويل بالسرير مخاطر صحية جسيمة مثل قرح الفراش وتيبس المفاصل. يوفر ممرضونا رعاية متكاملة تشمل تغيير وضعية المريض بانتظام حسب تعليمات الممرض، والنظافة الشخصية بالسرير.",
    },
    highlights: {
      en: [
        "Regular position changes, as instructed, to prevent bedsores",
        "Dignified bed-bathing, hair washing, and diaper changing",
        "Passive joint range-of-motion exercises to prevent stiffness",
        "Respiratory monitoring and prevention of congestion",
      ],
      fr: [
        "Changements de position réguliers, selon les consignes de soins",
        "Toilette complète au lit respectant la pudeur, change régulier",
        "Mobilisation passive des articulations pour limiter l'enraidissement",
        "Surveillance respiratoire et prévention de l'encombrement",
      ],
      ar: [
        "تغيير وضعية الاستلقاء بانتظام حسب تعليمات الممرض لتفادي قرح الفراش",
        "الاستحمام الكامل بالسرير وغسل الشعر وتغيير الحفاضات بأسلوب يحفظ الكرامة",
        "تحريك المفاصل والعضلات تمارين سلبية لمنع التصلب والتيبس",
        "متابعة الجهاز التنفسي والوقاية من تراكم الإفرازات",
      ],
    },
    faqs: {
      en: [
        {
          q: "How do you prevent bedsore complications?",
          a: "We combine frequent repositioning, skin protection barrier creams, nutritional support, and recommend anti-bedsore alternating pressure air mattresses.",
        },
      ],
      fr: [
        {
          q: "Comment prévenez-vous l'apparition des escarres ?",
          a: "Par des effleurages réguliers, des changements de position fréquents, une hydratation cutanée et l'utilisation conseillée d'un matelas anti-escarres.",
        },
      ],
      ar: [
        {
          q: "كيف تحمون المريض من الإصابة بقرح الفراش؟",
          a: "نقوم بتغيير وضعية المريض باستمرار، ترطيب الجلد بكريمات الحماية، الاهتمام بالتغذية، ونوصي دائماً باستخدام مرتبة الهواء الطبية المضادة للقرح.",
        },
      ],
    },
  },

  "pressure-ulcer-care-marrakech": {
    slug: "pressure-ulcer-care-marrakech",
    areas: {
      en: [
        "Targa",
        "Massira",
        "Daoudiate",
        "Agdal",
        "Gueliz",
        "Hivernage",
        "Menara",
        "Sidi Youssef Ben Ali",
      ],
      fr: [
        "Targa",
        "Massira",
        "Daoudiate",
        "Agdal",
        "Guéliz",
        "Hivernage",
        "Ménara",
        "Sidi Youssef Ben Ali",
      ],
      ar: [
        "تاركة",
        "المسيرة",
        "الداوديات",
        "أكدال",
        "جليز",
        "الهيفرناج",
        "المنارة",
        "سيدي يوسف بن علي",
      ],
    },
    packs: [],
    shortTitle: { en: "Pressure ulcers", fr: "Escarres", ar: "قرح الفراش" },
    procedures: ["complex-dressing", "simple-dressing"],
    category: "condition",
    title: {
      en: "Pressure Ulcer & Bedsore Treatment",
      fr: "Traitement des Escarres à Domicile",
      ar: "علاج قرح الفراش والقرح الجلدية بالمنزل",
    },
    subtitle: {
      en: "Sterile Dressing Care and Wound Monitoring",
      fr: "Nettoyage stérile, pansement cicatrisant et soins des escarres",
      ar: "تنظيف القرحة، وضع ضمادات معقمة متابعة الالتئام",
    },
    metaTitle: {
      en: "Pressure Ulcer Care Marrakech | Bedsore Dressing",
      fr: "Traitement Escarres Marrakech | Pansement Escarre",
      ar: "علاج قرح الفراش مراكش | غيار معقم لقرحة الفراش",
    },
    metaDescription: {
      en: "Bedsore and pressure ulcer dressing care in Marrakech. Specialized dressing changes and sterile wound care by qualified nurses.",
      fr: "Soins et pansements des escarres à domicile à Marrakech. Pansements spécialisés et soins stériles par nos infirmiers qualifiés.",
      ar: "علاج متخصص لقرح الفراش بالمنزل في مراكش. تنظيف القرح وتغيير الضمادات المعقمة بواسطة ممرضين مؤهلين.",
    },
    keywords: {
      en: [
        "pressure ulcer treatment Marrakech",
        "bedsore care home Marrakech",
        "complex dressing bedsore",
        "wound care nurse at home",
      ],
      fr: [
        "traitement escarres Marrakech",
        "soin escarre à domicile",
        "pansement escarre fesse talon",
        "infirmier pansement complexe",
      ],
      ar: [
        "علاج قرح الفراش مراكش",
        "تضميد قرحة الفراش بالمنزل",
        "تنظيف جروح الفراش المعقدة",
        "ممرض لغيار قرح الفراش",
      ],
    },
    description: {
      en: "Bedsores (pressure ulcers) require expert clinical management to heal and avoid deep tissue infections. Our nurses assess the ulcer stage (I to IV), apply specialized dressings (alginate, hydrogel), and set up strict preventive positioning protocols.",
      fr: "Les escarres nécessitent des compétences spécifiques pour cicatriser. Nos infirmiers évaluent le stade de la plaie, appliquent des pansements hydro-actifs et instaurent des règles strictes de décharge de pression.",
      ar: "تتطلب قرح الفراش (التقرحات الجلدية) علاجاً طبياً متخصصاً لتجنب التهاب العظام والالتهابات العميقة. يقوم ممرضونا بتقييم مرحلة القرحة (من الأولى للرابعة)، وتنظيفها وتطهيرها.",
    },
    highlights: {
      en: [
        "Aseptic cleaning and sterile dressing changes",
        "Use of advanced moisture-balanced wound dressings",
        "Pressure relief strategies (position changes, padding, floatation cushions)",
        "Written summary every week for the family and the doctor",
      ],
      fr: [
        "Nettoyage stérile et changement de pansements stériles",
        "Application de pansements adaptés au stade de la plaie",
        "Mise en décharge complète de la zone lésée (talons, sacrum)",
        "Synthèse écrite chaque semaine pour la famille et le médecin",
      ],
      ar: [
        "تنظيف معقم وتغيير الضمادات المعقمة",
        "استخدام ضمادات متقدمة تحافظ على رطوبة الجرح",
        "تخفيف الضغط الكامل عن المنطقة المصابة (العجز، الكعبين) بالوسائد",
        "ملخص مكتوب كل أسبوع للعائلة وللطبيب",
      ],
    },
    faqs: {
      en: [
        {
          q: "How long does it take for a bedsore to heal?",
          a: "Stage I/II bedsores can heal in a few weeks with proper care. Stage III/IV ulcers are complex and may take several months of consistent treatment.",
        },
      ],
      fr: [
        {
          q: "Combien de temps prend la cicatrisation d'une escarre ?",
          a: "Les escarres légères (stade 1/2) guérissent en quelques semaines. Les stades avancés (3/4) sont complexes et exigent plusieurs mois de soins rigoureux.",
        },
      ],
      ar: [
        {
          q: "كم من الوقت يستغرق شفاء قرحة الفراش؟",
          a: "يمكن للقرح البسيطة (المرحلة الأولى والثانية) أن تشفى خلال أسابيع قليلة مع الرعاية الصحيحة. أما المراحل المتقدمة (الثالثة والرابعة) فتحتاج أشهراً من العلاج المنتظم.",
        },
      ],
    },
  },
};
