import type { Action } from "@/domain/types";
import type { sources } from "./sources";

export type GuidanceEntry = Pick<
  Action,
  "id" | "category" | "title" | "summary"
> &
  Partial<
    Pick<
      Action,
      "cost" | "effort" | "minutes" | "condition" | "effect" | "group"
    >
  > & {
    hindiSummary: string;
    source?: keyof typeof sources;
  };

export const guidanceEntries: GuidanceEntry[] = [
  {
    id: "clean-room",
    category: "Indoor air",
    title: "Create a cleaner bedroom",
    summary:
      "Keep one room free of smoke. Run a correctly sized particle filter with clear space around its intake.",
    hindiSummary:
      "सोने के कमरे को धुएँ से दूर रखें। सही आकार का फ़िल्टर चलाएँ और उसके आसपास जगह रखें।",
    effect: "filter",
    condition: "filter",
    cost: "medium",
    effort: 2,
    minutes: 15,
  },
  {
    id: "indoor-exercise",
    category: "Routine",
    title: "Move vigorous exercise indoors",
    summary:
      "When outdoor pollution is high, choose gentle movement in a cleaner indoor space. A lower forecast is not automatically safe.",
    hindiSummary:
      "बाहर प्रदूषण अधिक हो तो साफ कमरे में हल्की कसरत करें। कम पूर्वानुमान का अर्थ सुरक्षित हवा नहीं है।",
    effect: "indoor",
    condition: "exercise",
  },
  {
    id: "mask-fit",
    category: "Health",
    title: "Check your respirator fit",
    summary:
      "For adults who must go out, consider a well-fitting N95 or FFP2. Gaps reduce protection. Never put a mask on a child under two; seek age-appropriate advice.",
    hindiSummary:
      "बाहर जाना ज़रूरी हो तो वयस्क सही फिट वाला N95 या FFP2 पहनें। दो साल से कम उम्र के बच्चे को मास्क न पहनाएँ।",
    effect: "mask",
    condition: "smog",
    cost: "low",
  },
  {
    id: "coal-safety",
    category: "Cooking & heating",
    title: "Never burn coal indoors",
    summary:
      "Stop using a coal angeethi in enclosed rooms. Carbon monoxide can kill without warning. Use layers or safe electric heating; a particle filter cannot remove CO.",
    hindiSummary:
      "बंद कमरे में कोयले की अंगीठी न जलाएँ। कार्बन मोनोऑक्साइड जानलेवा है। गरम कपड़े या सुरक्षित बिजली हीटर अपनाएँ। फ़िल्टर CO नहीं हटाता।",
    condition: "coal",
    source: "co",
  },
  {
    id: "family-check",
    category: "Health",
    title: "Check in with higher-risk family members",
    summary:
      "Children, older adults and people with heart or lung conditions may need extra protection. Ask their clinician about an individual action plan.",
    hindiSummary:
      "बच्चों, बुज़ुर्गों और हृदय या फेफड़े की बीमारी वाले लोगों का ध्यान रखें। डॉक्टर से व्यक्तिगत देखभाल योजना पूछें।",
    condition: "risk",
  },
  {
    id: "transit",
    category: "Transport",
    title: "Consider an available bus or metro",
    summary:
      "Compare a feasible transit journey with driving. Avoid long roadside waits; exposure and carbon savings are different questions.",
    hindiSummary:
      "जहाँ संभव हो कार की जगह बस या मेट्रो चुनें। सड़क किनारे लंबा इंतज़ार न करें। प्रदूषण से बचाव और कार्बन बचत अलग हैं।",
    effect: "transit",
    condition: "car",
    group: "commute",
  },
  {
    id: "carpool",
    category: "Transport",
    title: "Share a car journey",
    summary:
      "Share a route with another household when practical. Count the occupied seats when comparing per-person emissions.",
    hindiSummary:
      "जहाँ संभव हो दूसरी फ़ैमिली के साथ कार यात्रा साझा करें। प्रति व्यक्ति उत्सर्जन में यात्रियों की संख्या गिनें।",
    effect: "carpool",
    condition: "car",
    group: "commute",
  },
  {
    id: "forecast",
    category: "Routine",
    title: "Check the forecast before leaving",
    summary:
      "Compare hourly pollution, not a fixed clock rule. Prefer a lower-pollution window for unavoidable errands; postpone strenuous activity in severe smog.",
    hindiSummary:
      "निकलने से पहले घंटे का प्रदूषण देखें। ज़रूरी काम कम प्रदूषण के समय करें; गंभीर धुंध में कठिन कसरत टालें।",
  },
  {
    id: "no-incense",
    category: "Indoor air",
    title: "Skip indoor incense and candles",
    summary:
      "Choose a non-burning ritual or decoration. Removing indoor smoke sources complements filtration.",
    hindiSummary:
      "अगरबत्ती और मोमबत्ती की जगह बिना जलाए सजावट या पूजा का विकल्प अपनाएँ।",
  },
  {
    id: "exhaust",
    category: "Cooking & heating",
    title: "Use an outdoor-vented kitchen exhaust",
    summary:
      "Run the exhaust when cooking if available. Recirculating hoods do not remove all pollutants; avoid overheating oil.",
    hindiSummary:
      "खाना बनाते समय बाहर हवा निकालने वाला एग्ज़ॉस्ट चलाएँ। तेल को धुआँ उठने तक गरम न करें।",
  },
  {
    id: "clean-fuel",
    category: "Cooking & heating",
    title: "Explore a cleaner cooking option",
    summary:
      "If affordable and reliable, consider induction or LPG instead of biomass. Keep ventilation and safe installation in mind.",
    hindiSummary:
      "सुविधा और बजट हो तो लकड़ी की जगह इंडक्शन या LPG अपनाएँ। सुरक्षित फिटिंग और हवा निकासी ज़रूरी है।",
    condition: "biomass",
  },
  {
    id: "no-burning",
    category: "Community",
    title: "Keep waste out of fires",
    summary:
      "Separate waste and arrange authorized collection. Do not burn leaves or plastic; organize composting for suitable organic waste.",
    hindiSummary:
      "कचरा अलग करें और अधिकृत संग्रह करवाएँ। पत्ते या प्लास्टिक न जलाएँ; सही जैविक कचरे की खाद बनाएँ।",
  },
  {
    id: "wet-mop",
    category: "Indoor air",
    title: "Use a damp mop",
    summary:
      "Lift settled dust with a damp cloth or mop instead of dry sweeping. Avoid fragranced sprays.",
    hindiSummary:
      "सूखी झाड़ू के बजाय नम कपड़े या पोछे से धूल साफ करें। खुशबू वाले स्प्रे से बचें।",
  },
  {
    id: "ventilation",
    category: "Indoor air",
    title: "Ventilate when outdoor air improves",
    summary:
      "Check outdoor conditions before opening windows. Do not permanently seal a room with combustion sources; ventilation also controls gases and moisture.",
    hindiSummary:
      "बाहर की हवा सुधरने पर खिड़कियाँ खोलें। ईंधन जलने वाले कमरे को पूरी तरह बंद न करें।",
  },
  {
    id: "filter-change",
    category: "Indoor air",
    title: "Maintain your filter",
    summary:
      "Follow the manufacturer's replacement schedule. A dirty or incorrectly fitted filter can reduce airflow.",
    hindiSummary:
      "कंपनी के निर्देश अनुसार फ़िल्टर बदलें। गलत फिट या गंदगी से हवा का बहाव घट सकता है।",
  },
  {
    id: "no-ozone",
    category: "Indoor air",
    title: "Avoid ozone generators",
    summary:
      "Choose filtration that does not intentionally produce ozone. Ozone can irritate the lungs.",
    hindiSummary:
      "ओज़ोन बनाने वाली मशीन से बचें। ओज़ोन फेफड़ों को नुकसान पहुँचा सकता है।",
  },
  {
    id: "plants",
    category: "Indoor air",
    title: "Keep plants for enjoyment",
    summary:
      "Houseplants are not a substitute for source control, ventilation or particle filtration in a real room.",
    hindiSummary:
      "पौधे आनंद के लिए रखें। वे असली कमरे में धुआँ रोकने, हवा निकासी या फ़िल्टर का विकल्प नहीं हैं।",
  },
  {
    id: "cadr",
    category: "Indoor air",
    title: "Size a purifier to the room",
    summary:
      "Match clean-air delivery to room volume and practical fan speed. Check the smoke CADR and the noise level you can tolerate.",
    hindiSummary:
      "कमरे के आकार और पंखे की गति के अनुसार फ़िल्टर चुनें। धुएँ का CADR और आवाज़ जाँचें।",
  },
  {
    id: "diy-filter",
    category: "Indoor air",
    title: "Build DIY filters cautiously",
    summary:
      "Use a certified modern box fan and compatible high-efficiency filters following EPA guidance. Inspect cords; keep children, curtains and water away.",
    hindiSummary:
      "EPA निर्देश अनुसार सुरक्षित आधुनिक पंखा और उपयुक्त फ़िल्टर लें। तार जाँचें; बच्चों, पर्दों और पानी से दूर रखें।",
  },
  {
    id: "door-gaps",
    category: "Indoor air",
    title: "Reduce uncontrolled smoke entry",
    summary:
      "Seal obvious gaps where practical, without blocking required combustion vents or exits. Continue safe ventilation.",
    hindiSummary:
      "अनावश्यक दरारें बंद करें लेकिन ज़रूरी हवा निकासी और बाहर निकलने का रास्ता न रोकें।",
  },
  {
    id: "cleaner-vacuum",
    category: "Indoor air",
    title: "Choose effective dust capture",
    summary:
      "If vacuuming, use a well-sealed HEPA machine if available. Keep higher-risk people away during dusty cleaning.",
    hindiSummary:
      "उपलब्ध हो तो सील वाला HEPA वैक्यूम इस्तेमाल करें। सफाई के समय संवेदनशील लोगों को दूर रखें।",
  },
  {
    id: "no-coils",
    category: "Indoor air",
    title: "Use non-burning mosquito protection",
    summary:
      "Choose nets and screens instead of smoky mosquito coils. Follow product safety instructions.",
    hindiSummary:
      "धुआँ देने वाली कॉइल की जगह जाली और मच्छरदानी अपनाएँ। उत्पाद के निर्देश मानें।",
  },
  {
    id: "no-smoking",
    category: "Indoor air",
    title: "Keep the home smoke-free",
    summary:
      "Ask visitors to avoid smoking indoors and near doors or windows. Filtration does not make smoking indoors safe.",
    hindiSummary:
      "घर और दरवाज़े के पास धूम्रपान न करें। फ़िल्टर से घर में धूम्रपान सुरक्षित नहीं होता।",
  },
  {
    id: "clean-bedding",
    category: "Indoor air",
    title: "Clean bedroom dust gently",
    summary:
      "Use damp dusting on hard surfaces and follow bedding care instructions. Avoid shaking dusty fabrics indoors.",
    hindiSummary:
      "सख्त सतह नम कपड़े से साफ करें। धूल वाले कपड़े घर में न झाड़ें।",
  },
  {
    id: "air-inlet",
    category: "Indoor air",
    title: "Leave purifier inlets clear",
    summary:
      "Place the unit where air can circulate and cords cannot trip anyone. Follow the device manual.",
    hindiSummary: "फ़िल्टर ऐसी जगह रखें जहाँ हवा घूम सके और तार से कोई न गिरे।",
  },
  {
    id: "carbon-filter",
    category: "Indoor air",
    title: "Know particle and gas limits",
    summary:
      "HEPA captures particles; gas removal requires suitable sorbent media. Neither is a substitute for fixing a gas leak or removing CO sources.",
    hindiSummary:
      "HEPA कण पकड़ता है; गैस के लिए अलग माध्यम चाहिए। गैस रिसाव या CO के स्रोत को हटाना ज़रूरी है।",
  },
  {
    id: "humidity",
    category: "Indoor air",
    title: "Control dampness",
    summary:
      "Fix leaks and dry damp surfaces. Do not run a humidifier as a treatment for smog.",
    hindiSummary:
      "रिसाव ठीक करें और गीली जगह सुखाएँ। ह्यूमिडिफायर धुंध का इलाज नहीं है।",
  },
  {
    id: "garage",
    category: "Indoor air",
    title: "Keep engines outside",
    summary:
      "Never idle a vehicle in a garage, even with the door open. Keep exhaust away from air intakes.",
    hindiSummary:
      "खुले दरवाज़े वाले गैरेज में भी इंजन चालू न रखें। धुआँ हवा के प्रवेश से दूर रखें।",
  },
  {
    id: "generator",
    category: "Cooking & heating",
    title: "Never run generators indoors",
    summary:
      "Operate generators outdoors well away from openings, following manufacturer and emergency authority guidance.",
    hindiSummary:
      "जनरेटर घर के बाहर, खिड़की-दरवाज़ों से दूर चलाएँ। सुरक्षा निर्देश मानें।",
    source: "co",
  },
  {
    id: "co-alarm",
    category: "Cooking & heating",
    title: "Check carbon monoxide alarms",
    summary:
      "Use and maintain CO alarms according to local guidance and the device manual, especially where fuel-burning appliances exist.",
    hindiSummary:
      "ईंधन वाले उपकरण हों तो निर्देश अनुसार CO अलार्म लगाएँ और जाँचें।",
  },
  {
    id: "heater-clearance",
    category: "Cooking & heating",
    title: "Use electric heaters safely",
    summary:
      "Keep combustible materials clear. Follow electrical ratings and never leave unsafe heating unattended.",
    hindiSummary:
      "बिजली हीटर से जलने वाली चीज़ें दूर रखें। बिजली की क्षमता और सुरक्षा निर्देश मानें।",
  },
  {
    id: "layers",
    category: "Cooking & heating",
    title: "Stay warm without indoor burning",
    summary:
      "Use warm layers and bedding before lighting solid fuels indoors. Ensure anyone vulnerable has adequate safe warmth.",
    hindiSummary:
      "घर में ईंधन जलाने के बजाय गरम कपड़े और बिस्तर अपनाएँ। बुज़ुर्गों की सुरक्षित गरमाहट का ध्यान रखें।",
  },
  {
    id: "cooking-lid",
    category: "Cooking & heating",
    title: "Cook with less smoke",
    summary:
      "Use lids where appropriate and avoid charring food. Keep exhaust working during smoky cooking.",
    hindiSummary:
      "जहाँ संभव हो ढक्कन लगाएँ और भोजन जलाने से बचें। धुआँ निकलने पर एग्ज़ॉस्ट चलाएँ।",
  },
  {
    id: "stove-service",
    category: "Cooking & heating",
    title: "Service fuel-burning appliances",
    summary:
      "Have faulty burners or flues checked by a qualified person. Never use a gas stove to heat a room.",
    hindiSummary:
      "खराब बर्नर या चिमनी विशेषज्ञ से जाँचवाएँ। गैस चूल्हे से कमरा गरम न करें।",
  },
  {
    id: "window-timing",
    category: "Routine",
    title: "Choose ventilation using real conditions",
    summary:
      "There is no universally safe midday window. Compare current readings and forecasts, then ventilate briefly when conditions allow.",
    hindiSummary:
      "दोपहर हमेशा सुरक्षित नहीं होती। वर्तमान हवा और पूर्वानुमान देखकर हवा बदलें।",
  },
  {
    id: "school-run",
    category: "Routine",
    title: "Plan the school journey together",
    summary:
      "Check school advice and local conditions. Minimize time at congested gates; use safe supervised transport when feasible.",
    hindiSummary:
      "स्कूल की सलाह और स्थानीय हवा देखें। जाम वाले गेट पर कम रुकें और सुरक्षित यात्रा चुनें।",
  },
  {
    id: "work-break",
    category: "Routine",
    title: "Take cleaner-air breaks",
    summary:
      "If your work permits, take breaks in a cleaner indoor area during heavy smog. Workplace protection should be discussed with your employer.",
    hindiSummary:
      "काम में संभव हो तो धुंध के समय साफ कमरे में विश्राम लें। नियोक्ता से सुरक्षा पर बात करें।",
  },
  {
    id: "outdoor-worker",
    category: "Routine",
    title: "Make a practical worker plan",
    summary:
      "Discuss exposure reduction, suitable respiratory protection and rest areas with your employer. Do not assume outdoor work can simply be skipped.",
    hindiSummary:
      "नियोक्ता से कम धुआँ, सही सुरक्षा और विश्राम की जगह पर बात करें। हर व्यक्ति काम छोड़ नहीं सकता।",
  },
  {
    id: "wfh",
    category: "Transport",
    title: "Use agreed work-from-home days",
    summary:
      "If your job allows it, replace a commute on agreed days. The scenario calculator spreads those days across the week.",
    hindiSummary:
      "काम में अनुमति हो तो तय दिनों पर घर से काम करें। गणना इसे पूरे सप्ताह पर बाँटती है।",
    effect: "remote",
  },
  {
    id: "trip-chain",
    category: "Transport",
    title: "Combine necessary trips",
    summary:
      "Group errands along one route when practical, reducing repeat journeys without extending outdoor exposure unnecessarily.",
    hindiSummary:
      "ज़रूरी काम एक रास्ते में करें ताकि बार-बार यात्रा न हो और बाहर अधिक समय न बिताना पड़े।",
  },
  {
    id: "no-idling",
    category: "Transport",
    title: "Avoid unnecessary idling",
    summary:
      "Switch off when safely parked and waiting, following traffic rules. Never compromise vehicle or road safety.",
    hindiSummary:
      "सुरक्षित पार्किंग में इंतज़ार करते समय इंजन बंद करें। सड़क सुरक्षा और नियमों का पालन करें।",
  },
  {
    id: "tyres",
    category: "Transport",
    title: "Maintain the vehicle",
    summary:
      "Use manufacturer-recommended tyre pressure and servicing. The app does not assign a guaranteed saving to maintenance.",
    hindiSummary:
      "कंपनी के अनुसार टायर का दबाव और सर्विस रखें। बचत की गारंटी नहीं है।",
  },
  {
    id: "low-traffic",
    category: "Transport",
    title: "Choose a less congested route",
    summary:
      "Reduce time beside heavy traffic where a safe alternative exists. A park can still have polluted air during regional smog.",
    hindiSummary:
      "सुरक्षित विकल्प हो तो भारी यातायात से दूर रास्ता चुनें। धुंध में पार्क की हवा भी खराब हो सकती है।",
  },
  {
    id: "active-travel",
    category: "Transport",
    title: "Match walking and cycling to air quality",
    summary:
      "Active travel avoids tailpipe emissions, but do not increase strenuous outdoor exposure during severe pollution.",
    hindiSummary:
      "पैदल या साइकिल से वाहन का धुआँ बचता है, लेकिन गंभीर प्रदूषण में कठिन बाहरी गतिविधि न बढ़ाएँ।",
  },
  {
    id: "cabin",
    category: "Transport",
    title: "Manage cabin air thoughtfully",
    summary:
      "During short polluted stretches, use cabin filtration and recirculation if available; periodically admit cleaner air to avoid stuffiness.",
    hindiSummary:
      "छोटे प्रदूषित रास्ते में केबिन फ़िल्टर और रीसर्कुलेशन लें; बेहतर हवा मिलने पर हवा बदलें।",
  },
  {
    id: "ev",
    category: "Transport",
    title: "Compare electric travel honestly",
    summary:
      "Electric vehicles avoid tailpipe emissions but electricity and tyre wear still matter. Grid mix changes the carbon comparison.",
    hindiSummary:
      "बिजली वाहन में एग्ज़ॉस्ट नहीं होता, पर बिजली और टायर का प्रभाव रहता है।",
  },
  {
    id: "school-pool",
    category: "Transport",
    title: "Coordinate school transport",
    summary:
      "Consider safe supervised shared transport with families on the same route; follow the school's safeguarding rules.",
    hindiSummary:
      "एक रास्ते वाले परिवारों के साथ सुरक्षित निगरानी वाली स्कूल यात्रा साझा करें।",
  },
  {
    id: "delivery",
    category: "Transport",
    title: "Consolidate deliveries",
    summary:
      "If practical, group non-urgent orders. No numerical emissions saving is assigned without route data.",
    hindiSummary:
      "संभव हो तो गैर-ज़रूरी जल्दी वाली डिलीवरी एक साथ करें। रास्ते के आँकड़ों बिना बचत नहीं गिनी जाती।",
  },
  {
    id: "clean-air-room",
    category: "Community",
    title: "Set up a shared clean-air room",
    summary:
      "Agree an accessible room, safe filtration, maintenance owner and opening hours. Keep exits and ventilation safe.",
    hindiSummary:
      "सुलभ साफ कमरा, फ़िल्टर, रखरखाव ज़िम्मेदार और समय तय करें। निकास सुरक्षित रखें।",
  },
  {
    id: "dust-report",
    category: "Community",
    title: "Report dust through official channels",
    summary:
      "Record the place, time and visible issue safely. Use your city's pollution-control board or municipal complaint channel; avoid confrontation.",
    hindiSummary:
      "सुरक्षित दूरी से स्थान, समय और समस्या लिखें। नगर या प्रदूषण बोर्ड में शिकायत करें; टकराव न करें।",
  },
  {
    id: "covered-loads",
    category: "Community",
    title: "Ask for covered construction materials",
    summary:
      "Request covered stockpiles and lawful dust-control practices through the site manager or local authority.",
    hindiSummary: "निर्माण सामग्री ढकने और नियम अनुसार धूल रोकने को कहें।",
  },
  {
    id: "leaf-compost",
    category: "Community",
    title: "Compost suitable leaves",
    summary:
      "Use a managed compost system for appropriate organic waste. Do not burn collected leaves.",
    hindiSummary:
      "उपयुक्त जैविक कचरे और पत्तों की व्यवस्थित खाद बनाएँ; उन्हें न जलाएँ।",
  },
  {
    id: "school-notice",
    category: "Community",
    title: "Share a school air-quality notice",
    summary:
      "Tell families which local source is being checked and what activities are adjusted. Avoid unsupported closure or medical claims.",
    hindiSummary:
      "परिवारों को हवा का स्रोत और गतिविधि बदलाव बताएँ। बिना पुष्टि स्कूल बंद या चिकित्सा दावे न करें।",
  },
  {
    id: "check-neighbours",
    category: "Community",
    title: "Check on neighbours",
    summary:
      "Offer practical help with errands to neighbours at higher risk, with consent and respect for privacy.",
    hindiSummary:
      "अनुमति लेकर संवेदनशील पड़ोसियों के ज़रूरी काम में मदद करें। निजता का सम्मान करें।",
  },
  {
    id: "maintenance-rota",
    category: "Community",
    title: "Create a filter maintenance rota",
    summary:
      "Assign responsibility for checking communal filters, replacing them and recording maintenance dates.",
    hindiSummary:
      "साझा फ़िल्टर की जाँच और बदलने की ज़िम्मेदारी तथा तारीख तय करें।",
  },
  {
    id: "construction",
    category: "Community",
    title: "Coordinate dust prevention",
    summary:
      "Ask contractors to follow local dust-control requirements. Do not present outdoor sprays as a solution to regional smog.",
    hindiSummary:
      "ठेकेदारों से धूल नियंत्रण नियम मानने को कहें। पानी छिड़कना क्षेत्रीय धुंध का पूरा समाधान नहीं है।",
  },
  {
    id: "urgent-signs",
    category: "Health",
    title: "Recognize urgent symptoms",
    summary:
      "Seek urgent medical care for chest pain, breathing difficulty, blue lips or fainting. Do not rely on a chatbot to rule out an emergency.",
    hindiSummary:
      "सीने में दर्द, साँस की दिक्कत, नीले होंठ या बेहोशी में तुरंत चिकित्सा लें। चैट पर निर्भर न रहें।",
  },
  {
    id: "medicines",
    category: "Health",
    title: "Follow your clinician's plan",
    summary:
      "Continue prescribed care as directed. Do not change medication or dosage based on pollution advice from this app.",
    hindiSummary:
      "डॉक्टर की तय देखभाल मानें। ऐप के आधार पर दवा या मात्रा न बदलें।",
  },
  {
    id: "steam-myth",
    category: "Health",
    title: "Do not treat steam as protection",
    summary:
      "Steam does not filter ambient pollution or replace medical treatment. Avoid burns, especially around children.",
    hindiSummary:
      "भाप हवा का प्रदूषण नहीं छानती और इलाज का विकल्प नहीं है। जलने से बचें।",
  },
  {
    id: "pets",
    category: "Health",
    title: "Protect pets from smoke too",
    summary:
      "Keep pets away from smoke sources and seek veterinary advice for breathing problems. Never fit human respirators to animals.",
    hindiSummary:
      "पालतू जानवरों को धुएँ से दूर रखें। साँस की समस्या में पशु चिकित्सक से मिलें; मानव मास्क न पहनाएँ।",
  },
];
