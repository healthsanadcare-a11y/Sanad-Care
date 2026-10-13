/**
 * Nursing procedures catalog used by the service detail pages.
 *
 * These are the clinical procedures a nurse can carry out on prescription.
 * They intentionally carry no prices: the price is confirmed in writing
 * before the first visit.
 */

export const prestationsInfirmieres = [
  {
    id: "standard-nursing-visit",
    title: {
      fr: "Visite Infirmière Standard",
      ar: "زيارة تمريضية قياسية",
      en: "Standard Nursing Visit",
    },
    inclus: {
      fr: [
        "Mesure tension + température + oxygène",
        "Evaluation clinique générale",
        "Vérification de l'observance médicamenteuse",
        "Compte-rendu WhatsApp à la famille",
      ],
      ar: [
        "قياس ضغط الدم + درجة الحرارة + الأكسجين",
        "تقييم سريري عام",
        "التحقق من الالتزام بالأدوية",
        "تقرير عبر واتساب للعائلة",
      ],
      en: [
        "Blood pressure + temperature + oxygen check",
        "General clinical assessment",
        "Medication adherence verification",
      ],
    },
  },
  {
    id: "blood-sampling",
    title: {
      fr: "Prélèvement Sanguin",
      ar: "سحب الدم",
      en: "Blood Sampling",
    },
    inclus: {
      fr: [
        "Prélèvement sanguin au domicile",
        "Préparation des tubes et envoi au laboratoire",
        "Information de la famille sur les résultats",
        "Les analyses de laboratoire ne sont pas incluses",
      ],
      ar: [
        "سحب الدم في المنزل",
        "تحضير الأنابيب وإرسالها للمختبر",
        "إبلاغ العائلة بالنتائج",
        "تحاليل المختبر غير مشمولة",
      ],
      en: [
        "Home blood collection",
        "Tube preparation and delivery to the lab",
        "Informing the family of results",
        "Lab tests are not included",
      ],
    },
  },
  {
    id: "simple-dressing",
    title: {
      fr: "Pansement Simple",
      ar: "ضمادة بسيطة",
      en: "Simple Dressing",
    },
    inclus: {
      fr: [
        "Nettoyage et désinfection de la plaie",
        "Changement de pansement",
        "Evaluation de l'état de la plaie",
        "Compte-rendu WhatsApp à la famille",
      ],
      ar: ["تنظيف وتطهير الجرح", "تغيير الضمادة", "تقييم حالة الجرح", "تقرير عبر واتساب للعائلة"],
      en: [
        "Cleaning and disinfection of the wound",
        "Changing the dressing",
        "Wound status evaluation",
      ],
    },
  },
  {
    id: "complex-dressing",
    title: {
      fr: "Pansement Complexe / Escarre",
      ar: "ضمادة معقدة / قرحة الفراش",
      en: "Complex Dressing / Bedsore",
    },
    inclus: {
      fr: [
        "Nettoyage profond + détersion des tissus nécrotiques",
        "Pansement spécialisé selon le stade",
        "Evaluation et classification de la plaie",
        "Rapport médical détaillé pour le médecin",
      ],
      ar: [
        "تنظيف عميق + إزالة الأنسجة الميتة",
        "ضمادة متخصصة حسب المرحلة",
        "تقييم وتصنيف الجرح",
        "تقرير طبي مفصل للطبيب",
      ],
      en: [
        "Deep cleaning + debridement of necrotic tissue",
        "Specialized dressing according to stage",
        "Wound evaluation and classification",
        "Detailed medical report for the doctor",
      ],
    },
  },
  {
    id: "im-injection",
    title: {
      fr: "Injection Intramusculaire (IM)",
      ar: "حقن عضلي (IM)",
      en: "Intramuscular Injection (IM)",
    },
    inclus: {
      fr: [
        "Préparation du médicament + Injection IM",
        "Surveillance 10 min après l'injection",
        "Compte-rendu WhatsApp",
        "Le médicament n'est pas inclus",
      ],
      ar: [
        "تحضير الدواء + الحقن العضلي",
        "مراقبة لمدة 10 دقائق بعد الحقن",
        "تقرير عبر واتساب",
        "الدواء غير مشمول",
      ],
      en: [
        "Medication preparation + IM injection",
        "10-minute post-injection monitoring",
        "Medication is not included",
      ],
    },
  },
  {
    id: "sc-injection",
    title: {
      fr: "Injection Sous-Cutanée (SC)",
      ar: "حقن تحت الجلد (SC)",
      en: "Subcutaneous Injection (SC)",
    },
    inclus: {
      fr: [
        "Préparation du médicament + Injection SC",
        "Surveillance après l'injection",
        "Compte-rendu WhatsApp",
        "Le médicament n'est pas inclus",
      ],
      ar: [
        "تحضير الدواء + الحقن تحت الجلد",
        "مراقبة بعد الحقن",
        "تقرير عبر واتساب",
        "الدواء غير مشمول",
      ],
      en: [
        "Medication preparation + SC injection",
        "Post-injection monitoring",
        "Medication is not included",
      ],
    },
  },
  {
    id: "iv-infusion",
    title: {
      fr: "Pose de Perfusion IV",
      ar: "تركيب محلول وريدي (IV)",
      en: "IV Infusion Setup",
    },
    inclus: {
      fr: [
        "Pose du cathéter veineux périphérique",
        "Branchement de la perfusion + surveillance complète",
        "Ablation du cathéter + rapport détaillé",
        "La solution et le médicament ne sont pas inclus",
      ],
      ar: [
        "تركيب قسطرة وريدية محيطية",
        "ربط المحلول + مراقبة كاملة",
        "إزالة القسطرة + تقرير مفصل",
        "المحلول والدواء غير مشمولين",
      ],
      en: [
        "Peripheral venous catheter placement",
        "Infusion setup + full monitoring",
        "Catheter removal + detailed report",
        "Solution and medication are not included",
      ],
    },
  },
  {
    id: "stitch-removal",
    title: {
      fr: "Retrait Points / Agrafes",
      ar: "إزالة الغرز / الدبابيس",
      en: "Stitch / Staple Removal",
    },
    inclus: {
      fr: [
        "Ablation des fils ou agrafes de suture",
        "Nettoyage + évaluation de la cicatrisation",
        "Compte-rendu WhatsApp à la famille",
      ],
      ar: [
        "إزالة خيوط أو دبابيس الجراحة",
        "تنظيف + تقييم التئام الجروح",
        "تقرير عبر واتساب للعائلة",
      ],
      en: ["Removal of stitches or surgical staples", "Cleaning + healing evaluation"],
    },
  },
  {
    id: "glucose-insulin",
    title: {
      fr: "Surveillance Glycémie + Insuline",
      ar: "مراقبة مستوى السكر + الأنسولين",
      en: "Blood Glucose Monitoring + Insulin",
    },
    inclus: {
      fr: [
        "Mesure de la glycémie capillaire",
        "Enregistrement et alerte en cas de valeur anormale",
        "Injection d'insuline si prescrite",
        "L'insuline n'est pas incluse",
      ],
      ar: [
        "قياس سكر الدم الشعيري",
        "تسجيل وتنبيه في حالة وجود قيمة غير طبيعية",
        "حقن الأنسولين إذا وُصف",
        "الأنسولين غير مشمول",
      ],
      en: [
        "Capillary blood glucose measurement",
        "Recording and alerting for abnormal values",
        "Insulin injection if prescribed",
        "Insulin is not included",
      ],
    },
  },
  {
    id: "cardio-monitoring",
    title: {
      fr: "Surveillance Cardio-Tensionnelle",
      ar: "مراقبة القلب وضغط الدم",
      en: "Cardio-Tensional Monitoring",
    },
    inclus: {
      fr: [
        "Mesure tension (x2) + pouls + saturation en oxygène",
        "Enregistrement des symptômes du patient",
        "Rapport structuré envoyé au médecin traitant",
        "Alerte immédiate en cas de Red Flag",
      ],
      ar: [
        "قياس ضغط الدم (مرتين) + النبض + تشبع الأكسجين",
        "تسجيل أعراض المريض",
        "تقرير منظم يُرسل للطبيب المعالج",
        "تنبيه فوري في حالة الخطر",
      ],
      en: [
        "Blood pressure (x2) + pulse + oxygen saturation",
        "Recording patient symptoms",
        "Structured report sent to attending physician",
        "Immediate alert in case of Red Flag",
      ],
    },
  },
];
