export const pollutionSources = [
  {
    id: "waste-burning",
    en: {
      label: "Waste burning",
      action:
        "Agree waste collection times; report burning through official channels.",
    },
    hi: {
      label: "कचरा जलाना",
      action:
        "कचरा संग्रह का समय तय करें; जलाने की शिकायत आधिकारिक चैनल पर करें।",
    },
  },
  {
    id: "traffic",
    en: {
      label: "Traffic exhaust",
      action: "Add no-idling signs at school and society gates.",
    },
    hi: {
      label: "वाहन का धुआँ",
      action: "स्कूल और परिसर में इंजन बंद रखने के संकेत लगाएँ।",
    },
  },
  {
    id: "construction",
    en: {
      label: "Construction dust",
      action: "Request site barriers and wet dust-control practices.",
    },
    hi: {
      label: "निर्माण की धूल",
      action: "धूल के लिए निर्माण स्थल की घेराबंदी और गीली सफ़ाई माँगें।",
    },
  },
  {
    id: "generators",
    en: {
      label: "Diesel generators",
      action:
        "Ask the committee about generator maintenance and cleaner backup.",
    },
    hi: {
      label: "डीज़ल जनरेटर",
      action: "जनरेटर रखरखाव और स्वच्छ बैकअप पर समिति से चर्चा करें।",
    },
  },
  {
    id: "cooking",
    en: {
      label: "Biomass cooking",
      action: "Share cleaner cooking options and local support schemes.",
    },
    hi: {
      label: "ठोस ईंधन पर खाना",
      action: "स्वच्छ खाना पकाने के विकल्प और सहायता योजनाएँ साझा करें।",
    },
  },
  {
    id: "industry",
    en: {
      label: "Industry",
      action: "Report visible industrial emissions through official channels.",
    },
    hi: {
      label: "उद्योग",
      action:
        "उद्योग के दिखाई देने वाले उत्सर्जन की आधिकारिक चैनल पर शिकायत करें।",
    },
  },
] as const;

export type PollutionSource = (typeof pollutionSources)[number];

export const scenarioCopy = {
  en: {
    kind: "Community type",
    neighbourhood: "Neighbourhood",
    school: "School",
    apartment: "Apartment society",
    households: "Households",
    participation: "Participation",
    sources: "Local pollution sources",
    projection: "Collective impact scenario",
    assumptions:
      "Households × participation × one commuter’s daily saving × seven days. Not a forecast or measured result. No household health effects are multiplied.",
  },
  hi: {
    kind: "समुदाय का प्रकार",
    neighbourhood: "मोहल्ला",
    school: "स्कूल",
    apartment: "आवास समिति",
    households: "परिवार",
    participation: "भागीदारी",
    sources: "स्थानीय प्रदूषण स्रोत",
    projection: "सामूहिक प्रभाव का उदाहरण",
    assumptions:
      "परिवार × भागीदारी × एक यात्री की दैनिक बचत × सात दिन। यह भविष्यवाणी या माप नहीं है। स्वास्थ्य प्रभाव को गुणा नहीं करते।",
  },
} as const;
