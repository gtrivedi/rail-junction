// Every piece of static copy. Pages, the header, the footer and the SEO tags read from here,
// so the words on screen and the words search engines see stay the same.

export const TEXT = {
  site: {
    lead: "Rail",
    accent: "Junction",
    name: "Rail Junction",
    title: "Rail Junction: Train Seat Availability & Live Running Status",
    // Header line, home meta description, social preview and schema description.
    description:
      "Check train seats and fares, live running status, coach positions and station boards. It is free, and no login is needed.",
    heading: "Train seats, live running status and coach position",
    keywords: [
      "train seat availability",
      "train fare",
      "live train running status",
      "train running status",
      "coach position",
      "train coach position",
      "railway station board",
      "trains between stations",
      "Indian Railways",
    ],
    features: [
      "Seat availability and fares between two stations",
      "Seat availability for one specific train",
      "Live train running status",
      "Coach position",
      "Station explorer with live departures and arrivals",
    ],
    footerAbout: "Train information only. No tickets are sold here.",
    disclaimer:
      "Disclaimer: Independent Indian Railways information guide, not affiliated with IRCTC or Indian Railways. Information shown on this website (timings, seats, fares, platforms, and city details) may be delayed or wrong — always confirm with official IRCTC / Indian Railways before travelling.",
    keyNoticeLead:
      "Station names and codes below are real. Live trains and seat numbers need a live railway data API key configured in",
    keyNoticeEnd: "then restart.",
    keyEnv: "live API key",
    keyFile: ".env.local",
  },

  nav: {
    home: "Home",
    main: "Main",
    tools: "Tools",
    help: "Help",
    social: "Social media",
    menu: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    breadcrumb: "Breadcrumb",
    faq: "Frequently asked questions",
    backToTop: "Back to top",
    howItWorks: "How it works",
    moreTools: "More train tools",
    questionsAbout: "Questions about",
    homeLabel: "home",
  },

  shared: {
    checking: "Checking…",
    trainLabel: "Train number or name",
    pickTrain: "Pick a train from the list, or type its 4 or 5 digit number.",
    calendar: {
      placeholder: "Pick a date",
      previousMonth: "Previous month",
      nextMonth: "Next month",
      clear: "Clear",
      today: "Today",
      weekdays: ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"],
    },
  },

  news: {
    heading: "Today's rail news",
    note: "Ten top Indian Railways stories from the last 24 hours. Swipe or use the arrows. Each headline opens the publisher's page. Via Google News.",
    empty: "No rail news found right now. Please check back later.",
    newTab: "Opens in a new tab",
    previous: "Previous stories",
    next: "Next stories",
  },

  faq: [
    {
      question: "How do I check train seat availability?",
      answer:
        "Choose a boarding station and a destination, pick a date and select Check seat availability. Every train between them is listed with the seat status and fare for each class. For one train, use the Specific train tab.",
    },
    {
      question: "Can I see where a train is right now?",
      answer:
        "Yes. Live running status shows its current position and how late or early it is. Enter the train number or name and the day it leaves its first station.",
    },
    {
      question: "What does the station explorer show?",
      answer:
        "Trains due at a station from about 2 hours ago to the next 8 hours: ones that start there, end there or pass through, with platform and delay when available.",
    },
    {
      question: "How do I find where my coach will stop?",
      answer:
        "Coach position lists the coaches in order, counted from the engine, at the station you choose.",
    },
    {
      question: "Can I book tickets or check a PNR here?",
      answer:
        "No. Rail Junction shows information only and does not sell tickets. PNR status is not available right now. It is not affiliated with IRCTC or Indian Railways.",
    },
    {
      question: "Do I need an account?",
      answer: "No. There is no login, and the checks on this page are free.",
    },
  ],

  pages: {
    findTrain: {
      name: "Find a train",
      title: "Find Trains Between Stations",
      description:
        "Find every train between two stations with departure times through the day, running days, and live seat status. Free, no login needed.",
      h1: "Trains between stations",
      intro: "Every train on your route, with departure bands through the day, running days, and seats left in each class.",
      steps: [
        "Pick the From and To stations, or tap a recent search.",
        "Pick a journey date or use the date strip to compare days.",
        "Select Find trains to see every train on the route.",
        "Filter by time of day (Early, Morning, Afternoon, Evening, Night) or travel class.",
      ],
      faq: [
        {
          question: "How do I find trains between two stations?",
          answer:
            "Enter the boarding and destination stations, pick your journey date, and click Find trains. You can narrow results by departure time of day, train type, or exact stations.",
        },
        {
          question: "What do the time-of-day bands show?",
          answer:
            "Departures are grouped into Early (12am–6am), Morning (6am–12pm), Afternoon (12pm–4pm), Evening (4pm–8pm), and Night (8pm–12am). Click any band to filter the list.",
        },
      ],
    },
    availability: {
      name: "Seat availability",
      title: "Train Seat Availability & Fare Check",
      description:
        "Check train seats and fares between two stations, or for one train, by date and class. It is free, and no login is needed.",
      h1: "Train seat availability and fares",
      intro: "Pick two stations and a date to see every train, with seats and fares. Or check one train.",
      steps: [
        "Choose the boarding and destination stations, or switch to Specific train for one train.",
        "Pick the travel date.",
        "Select Check seat availability.",
        "Read the seat status and fare for each class.",
      ],
      faq: [
        {
          question: "How do I check seats between two stations?",
          answer:
            "Choose both stations, pick the date and select Check seat availability. Every train is listed with the seat status and fare for each class.",
        },
        {
          question: "Does it include the other stations in a city?",
          answer:
            "Yes. Trains that start or stop at any station in the boarding or destination city are listed, and each train shows the stations it actually uses.",
        },
        {
          question: "Can I check one train only?",
          answer: "Yes. Use the Specific train tab.",
        },
        {
          question: "Can I book a ticket here?",
          answer:
            "No. Rail Junction shows information only and does not sell tickets. It is not affiliated with IRCTC or Indian Railways.",
        },
      ],
    },
    liveStatus: {
      name: "Live running status",
      title: "Live Train Running Status",
      description:
        "See where a train is right now and whether it is late or early. Enter the train and the day it started. It is free, and no login is needed.",
      h1: "Live train running status",
      intro: "See where a train is right now, and whether it is late or early.",
      steps: [
        "Type the train number or name and pick it from the list.",
        "Choose the start date: the day the train leaves its first station.",
        "Select Check live status.",
        "Read the current position and the delay.",
      ],
      faq: [
        {
          question: "How do I check a train's live status?",
          answer:
            "Enter the train and its start date, then select Check live status. You see where it is and how late or early it is.",
        },
        {
          question: "Why does it ask for the start date?",
          answer:
            "The same train runs on many days. The start date picks which run to show.",
        },
        {
          question: "Do I need an account?",
          answer: "No. There is no login, and the check is free.",
        },
      ],
    },
    stationExplorer: {
      name: "Station explorer",
      title: "Station Board: Trains Due at a Station",
      description:
        "See trains due at a station from about 2 hours ago to the next 8 hours, with platform and delay when available.",
      h1: "Trains due at a station",
      intro: "See what leaves soon, what starts here and what passes through.",
      steps: [
        "Type a station or city and pick it from the list.",
        "Select Explore.",
        "Open a tile to see the trains it counts.",
      ],
      faq: [
        {
          question: "What time range does the board cover?",
          answer: "From about 2 hours ago to the next 8 hours.",
        },
        {
          question: "What does each train show?",
          answer:
            "Trains that start here, end here or pass through, with platform and delay when available.",
        },
        {
          question: "Can I search by city?",
          answer: "Yes. Type a station or a city and pick it from the list.",
        },
      ],
    },
    cityGuide: {
      name: "City guide",
      title: "Indian Railway City Guide: Multi-Station Hubs, Metro Links & Direct Trains",
      description:
        "Compare every major railway station in Delhi, Mumbai, Kolkata, Chennai, Bengaluru, Hyderabad, Lucknow, Pune, Ahmedabad, and Kanpur with metro links, platforms, routes, and live direct train counts.",
      h1: "Railway city guide",
      intro:
        "Compare every terminal in a multi-station city — platforms, metro connections, airport transfers, mix-up warnings, and live direct trains to your destination.",
      steps: [
        "Pick a major railway hub or search any Indian city or station.",
        "Compare platforms, daily trains, metro links, airports, temples, bus stands, malls, and city areas.",
        "Choose a destination (or tap a popular route chip) to rank stations by live direct trains.",
        "Jump straight to any station's live board, train finder, or seat availability.",
      ],
      faq: [
        {
          question: "Why do big Indian cities have multiple railway stations?",
          answer:
            "Major hubs split trains by direction and railway zone — for example, eastbound Delhi trains often start from Anand Vihar (ANVT) while westbound trains use New Delhi (NDLS) or Hazrat Nizamuddin (NZM).",
        },
        {
          question: "How does live destination ranking work?",
          answer:
            "When you pick a destination, Rail Junction checks today's live direct trains from each station in the city and ranks them by direct train count and fastest journey time.",
        },
        {
          question: "Can I check a city that is not in the featured hubs?",
          answer:
            "Yes. Type any Indian city or station code in the search box to group nearby stations in that city and check direct trains.",
        },
      ],
    },
    coach: {
      name: "Coach position",
      title: "Train Coach Position at a Station",
      description:
        "See where each coach stands at your station, counted from the engine. It is free, and no login is needed.",
      h1: "Train coach position",
      intro: "See where each coach stops at your station, counted from the engine.",
      steps: [
        "Type the train number or name and pick it from the list.",
        "Choose the station where you will board.",
        "Select Show coach position.",
        "Read the coach order from the engine at that station.",
      ],
      faq: [
        {
          question: "How is the coach position shown?",
          answer: "Coaches are listed in order, counted from the engine, at the station you choose.",
        },
        {
          question: "Which station should I pick?",
          answer: "The station where you board. The order is counted from the engine there.",
        },
        {
          question: "Do I need an account?",
          answer: "No. There is no login, and the check is free.",
        },
      ],
    },
    pnr: {
      name: "PNR status",
      title: "PNR Status",
      description:
        "PNR status is not available right now. Seat availability, live status, coach position and the station board all work.",
      h1: "PNR status",
      intro: "See the booking and current status of a ticket. This tool is off for now.",
      steps: [],
      faq: [],
    },
  },

  cards: {
    availability: {
      description: "Find your seat, compare trains and see the fare for each class.",
      searchByRoute: "Search by selected route",
      specificTrain: "Search for specific train",
      emu: "EMU / local trains",
      // Shorter tab labels for phones.
      searchByRouteShort: "By route",
      specificTrainShort: "By train",
      emuShort: "EMU / local",
      emuNote:
        "EMU, DEMU, MEMU and Passenger trains are unreserved, so only the two stations you pick are used. Note: the live station board covers a rolling 8-hour window rather than a full 24-hour unreserved timetable.",
      findEmu: "Find local trains",
      findingEmu: "Finding trains…",
      checkingEmu: "Finding local trains between these stations…",
      hintEmu: "Try GZB (Ghaziabad) to NDLS (New Delhi).",
      freeToCheck: "Free to check",
      train: "Train",
      trainPlaceholder: "e.g. 12951 or Rajdhani",
      trainNote: "Train name or 4–5 digit number.",
      trainOnly: "Only this train is shown, with every class it runs.",
      boarding: "Boarding station",
      boardingPlaceholder: "e.g. Mumbai CSMT",
      destination: "Destination station",
      destinationPlaceholder: "e.g. New Delhi",
      swap: "Swap stations",
      cityNote:
        "Includes trains that start or stop at any station in the same city, such as Kanpur Central and Kanpur Anwarganj.",
      date: "Travel date",
      quota: "Quota",
      check: "Check seats",
      checking: "Checking seats…",
      checkingTrain: "Checking seats on this train…",
      checkingRoute: "Checking seats on this route…",
      needStations: "Choose both stations from the list, or type a station code such as NDLS.",
      sameStation: "The boarding and destination stations must be different.",
      needDate: "Choose a valid travel date.",
      hintTrain: "Try train 12951 from MMCT (Mumbai Central) to NDLS (New Delhi).",
      hintRoute: "Try NDLS (New Delhi) to MMCT (Mumbai Central).",
    },
    liveStatus: {
      description: "Where is the train right now, and is it late?",
      date: "Train start date",
      check: "Check status",
      loading: "Fetching live running status…",
      needDate: "Pick a valid start date.",
      currentStop: "Last station crossed · ",
      hint: "Try 12951 or type Rajdhani. Use the day that train leaves its first station.",
    },
    stationExplorer: {
      description: "See what is due now: what leaves soon, what starts here and what passes through.",
      label: "Search a station or city",
      placeholder: "e.g. Pune (PUNE)",
      explore: "Check station",
      exploring: "Exploring…",
      loading: "Reading the live board…",
      needStation: "Choose a station from the list, or type its code, such as PUNE.",
      hint: "Try CPA (Kanpur Anwarganj) or NDLS (New Delhi).",
    },
    coach: {
      description: "Where each coach stands at the station you pick, counted from the engine.",
      station: "Station",
      show: "Check coaches",
      loading: "Fetching coach position…",
      engineOtherEnd: "Engine at the other end from the start",
      engineSameEnd: "Engine at the same end as the start",
      selfPropelled: "Self-propelled set",
      pushPull: "Push-pull (engine at both ends)",
      reversesHere:
        "The engine changes ends here. This is the order as the train leaves, from the new engine end.",
      reversedEarlier:
        "The engine changed ends earlier. This is the order from the engine at this station.",
      sameEndHere: "The engine is still at the same end as at the start.",
      sameEndAlways: "The engine stays at the same end for the whole run.",
      coaches: "coaches",
      reversalMark: " · engine changes ends",
      hint: "Try 12951, then pick the station you are boarding at.",
      engine: "Engine",
      front: "Front of the train",
      lhb: "LHB coaches",
      icf: "ICF coaches",
      trainset: "Train set",
    },
    pnr: {
      description: "See the booking and current status of a ticket.",
      label: "PNR number",
      placeholder: "Enter your 10 digit PNR",
      check: "Check PNR",
      loading: "Checking PNR…",
      invalid: "Enter a valid 10-digit PNR number.",
      unavailable:
        "PNR status is not available right now. Seat availability, live running status, coach position and the station explorer all work.",
      passenger: "Passenger",
      booking: "Booking",
      current: "Current",
      chart: "Chart:",
      prepared: "Prepared",
      notPrepared: "Not prepared yet",
    },
    cityGuide: {
      title: "City guide",
      description:
        "Pick any station to see all long-distance stations in its city, and optionally rank them by direct trains to your destination.",
      stationLabel: "City or station",
      stationPlaceholder: "e.g. New Delhi, Mumbai, Kolkata",
      destLabel: "Going to (optional)",
      destPlaceholder: "e.g. Kanpur Central, Patna, Varanasi",
      submit: "Check city guide",
      clear: "Clear",
      noDirect: "No direct trains",
      seeTrains: "See trains",
      fares: "₹ Fares",
      addDestHint: "Add a destination above to rank these stations by direct trains.",
      loadError: "Could not load today's trains. Please try again.",
      partialError: " Some stations failed to load, so their counts may be low.",
      mixUpPrefix: "Easy to mix up in",
    },
  },

  home: {
    hero: {
      eyebrow: "Live Indian Railways tools · Free & no login",
      titleLead: "One clear workspace for every",
      titleAccent: "railway journey.",
      subtitle:
        "Check seat availability and fares, track live train running status, explore station boards, compare city terminals, and inspect coach positions — built for fast, confident travel decisions.",
      trustItems: ["Free to check", "No account required", "Live data for Indian Railways"],
      popularTrains: [
        "12951 · Mumbai Rajdhani",
        "12302 · Howrah Rajdhani",
        "12009 · Shatabdi Express",
        "22435 · Vande Bharat",
        "12259 · Sealdah Duronto",
        "12626 · Kerala Express",
        "12860 · Gitanjali Express",
        "12723 · Telangana Express",
      ],
      boardTitle: "RAIL JUNCTION",
      clockTime: "16:55 PF1",
      floatTrain: "12951 · Rajdhani",
      floatStatus: "On time · PF 1 · 16:55",
      floatSeats: "AVL 24",
      floatFare: "3A · ₹1,110",
      floatRoute: "NDLS → CNB",
    },
    pillars: [
      {
        tone: "teal",
        tag: "Smart tools",
        title: "Station, city & coach guides",
        summary:
          "Compare every long-distance terminal in a city, view 10-hour live station boards, and check exact coach positions counted from the engine.",
        bullets: [
          "Live station boards",
          "Multi-station city guide",
          "Coach position layout",
          "Reversal-aware ordering",
        ],
        sectionKey: "stationExplorer",
        cta: "Explore stations",
      },
      {
        tone: "indigo",
        tag: "Live",
        title: "Seat availability & fares",
        summary:
          "Check real-time seat status across every class — 1A, 2A, 3A, SL, CC and 2S — with confirmation odds and itemised fare breakdowns.",
        bullets: [
          "Confirmation probability",
          "Multi-day date strip",
          "All quotas & classes",
          "Fare breakup on hover",
        ],
        sectionKey: "availability",
        cta: "Check seats",
      },
      {
        tone: "emerald",
        tag: "Real-time",
        title: "Live train running status",
        summary:
          "Track where your train is right now, how early or late it is running, upcoming platform numbers, and delay-aware arrival times.",
        bullets: [
          "Current station & delay",
          "Upcoming stop ETAs",
          "Platform numbers",
          "Origin to destination timeline",
        ],
        sectionKey: "liveStatus",
        cta: "Track train",
      },
    ],
    compare: {
      eyebrow: "Why Rail Junction",
      title: "Clear answers instead of scattered railway tabs",
      lead: "Indian Railways moves millions of passengers every day, yet checking seats, delays, terminals and coach positions usually takes four different sites. Rail Junction puts them together in one place.",
      painHeading: "Fragmented & reactive",
      painPoints: [
        "Uncertain waitlist confirmation chances",
        "Train info scattered across slow, cluttered tabs",
        "Hard to tell which city station has direct trains",
        "Guessing where your coach will stop on the platform",
        "Login walls just to check a seat or delay",
      ],
      answerHeading: "The questions we answer",
      answers: [
        "Are seats available and what is the exact fare?",
        "What are my odds of a waitlisted ticket confirming?",
        "Where is my train right now and which platform is next?",
        "Which station in my city has the most direct trains?",
        "Where will my coach stand relative to the engine?",
      ],
    },
    bento: {
      eyebrow: "Built for every step",
      title: "Everything you need before you reach the platform",
      lead: "From comparing seat classes to finding your exact coach, each tool highlights what matters most at a glance.",
      disclaimer:
        "Previews above are illustrative examples — use the live tools on this page for real-time journeys.",
    },
  },

  results: {
    train: "train",
    trains: "trains",
    on: "on",
    withSeats: "with seats available",
    onlySeats: "Only trains with seats",
    onlyPremium: "Premium trains only",
    onlySuperfast: "Superfast only",
    onlyExactStations: "Exact stations only",
    noFilterMatch: "No trains match the selected filters.",
    runsDaily: "Runs daily",
    runsOn: "Runs on",
    pantry: "Pantry",
    noPantry: "No pantry",
    noSeats: "No train has seats available on this date. Try another day from the strip above.",
    trainColumn: "Train",
    journeyColumn: "Journey",
    classes: "Classes:",
    seats: "Seats:",
    seatLegend:
      "AVL = seats available · RAC = reservation against cancellation · WL = waiting list · N/A = not available. Hover or tap a status for the original text, or a fare for its price breakup.",
    noTrainOnDate:
      "This train does not run between these stations on this date. Check the stations, or try another day.",
    noTrains: "No trains found between these stations. Check the stations, or try another day.",
    emu: {
      trains: "EMU / MEMU / Passenger trains",
      train: "EMU / MEMU / Passenger train",
      window: "in the next 8 hours",
      fare: "Ordinary fare",
      fareNote: "Second class, one adult, journey ticket",
      leaves: "Leaves",
      arrives: "arrives",
      none: "No EMU, DEMU, MEMU or Passenger train is listed for the next 8 hours on the live station board.",
      note: "Booked times from the 8-hour live board at the boarding station. A train is listed when its timetable reaches the destination station.",
      sameTime: "same 8-hour window as now",
      unchecked:
        "Some trains could not be checked just now due to rate limits. Try again in a minute.",
      runs: "Runs",
      noneOtherDay:
        "No EMU, DEMU, MEMU or Passenger train is listed for this 8-hour window on that date.",
      noteOtherDay:
        "Booked times from the current 8-hour live board, filtered to trains that run on this weekday.",
    },
    updatedAt: "Updated at",
    codeOrName: "Code or name",
    typeTrain: "Type train number or name",
    today: "Today",
    dateStrip: "Pick a date from 5 days before to 15 days after the selected date",
    board: {
      all: { title: "on the board", empty: "No trains are due at this station right now." },
      starting: { title: "starting here", empty: "No train starts here in this window." },
      ending: { title: "ending here", empty: "No train ends here in this window." },
      passing: { title: "passing through", empty: "No train is passing through in this window." },
    },
    stationBoard: {
      from: "from",
      to: "to",
      arrives: "arrives",
      cancelled: "Cancelled",
      hide: "Hide",
      show: "Show",
      theseTrains: "these trains.",
      leavingSoon: "Leaving in the next 4 hours",
      bookedTimes: "Booked times. Open the live board for delays and platforms.",
      noneLeaving: "No train is booked to leave in the next 4 hours.",
      liveBoard: "Live board",
      departure: "departure",
      departures: "departures",
      due: "due",
      trainsDue: "Trains due",
      windowNote: "from 2 hours ago to the next 8 hours",
      startHere: "Start here",
      beginJourney: "begin their journey",
      endHere: "End here",
      finishJourney: "finish their journey",
      passThrough: "Pass through",
      stopOnWay: "stop on the way",
      firstLast: "First · last out",
      inWindow: "in this window",
      tapHint: "Tap a number above to see which trains it counts.",
      train: "train",
      trains: "trains",
      platform: "Platform",
    },
  },
};

// Footer social links. Replace each href with the real profile URL.
export const SOCIAL_LINKS = [
  { key: "facebook", name: "Facebook", href: "https://www.facebook.com" },
  { key: "x", name: "X", href: "https://x.com" },
  { key: "instagram", name: "Instagram", href: "https://www.instagram.com" },
  { key: "linkedin", name: "LinkedIn", href: "https://www.linkedin.com" },
  { key: "youtube", name: "YouTube", href: "https://www.youtube.com" },
];

// Days of the week for the running-days indicator on train results.
export const RUNNING_DAYS = [
  { code: "SUN", short: "S", name: "Sunday" },
  { code: "MON", short: "M", name: "Monday" },
  { code: "TUE", short: "T", name: "Tuesday" },
  { code: "WED", short: "W", name: "Wednesday" },
  { code: "THU", short: "T", name: "Thursday" },
  { code: "FRI", short: "F", name: "Friday" },
  { code: "SAT", short: "S", name: "Saturday" },
];

// Booking quotas, as [railway code, label]. "GN" is the plain General quota.
export const DEFAULT_QUOTA = "GN";
export const QUOTAS = [
  { code: "GN", label: "General" },
  { code: "LD", label: "Ladies" },
  { code: "SS", label: "Lower Berth/Sr. Citizen" },
  { code: "HP", label: "Person with Disability" },
  { code: "DF", label: "Duty Pass" },
  { code: "TQ", label: "Tatkal" },
  { code: "PT", label: "Premium Tatkal" },
];
