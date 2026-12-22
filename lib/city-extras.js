// Original, copyright-safe city amenities & area reference for major Indian Railways hubs.
// Covers bus terminals, temples & heritage sites, malls & markets, neighbourhoods, and local food/stay tips.

export const CITY_EXTRAS = {
  delhi: {
    busStands: [
      { name: "Kashmere Gate ISBT", near: "DLI (2 km) / NDLS (4 km)", routes: "Himachal, Punjab, Haryana, Uttarakhand, Chandigarh" },
      { name: "Anand Vihar ISBT", near: "ANVT (walkable)", routes: "UP, Uttarakhand, Bihar, and NCR express buses" },
      { name: "Sarai Kale Khan ISBT", near: "NZM (500 m)", routes: "Agra, Mathura, Jaipur, Gwalior, Rajasthan" },
    ],
    temples: [
      { name: "Akshardham Temple", near: "ANVT / NZM (7 km)", note: "Monumental sandstone complex on the Blue Line Metro" },
      { name: "Birla Mandir (Laxminarayan)", near: "NDLS (3 km)", note: "Historic central Delhi temple near Connaught Place" },
      { name: "Kalkaji & Lotus Temple", near: "NZM (8 km)", note: "Iconic spiritual landmarks in South Delhi" },
      { name: "Bangla Sahib Gurudwara", near: "NDLS (2.5 km)", note: "Peaceful Sikh shrine open 24/7 with community langar" },
    ],
    mallsAndMarkets: [
      { name: "Connaught Place & Janpath", near: "NDLS (1.5 km)", note: "Colonial-era shopping, dining, and metro interchange" },
      { name: "Chandni Chowk & Kinari Bazar", near: "DLI (500 m)", note: "Heritage wholesale market and Old Delhi street food" },
      { name: "Select Citywalk (Saket) & DLF Promenade", near: "NZM / DEC (10–12 km)", note: "Premium South Delhi shopping & cinema hubs" },
    ],
    areas: [
      { area: "Central Delhi / Connaught Place / Karol Bagh", bestStation: "NDLS", note: "Hotels, business offices, and Yellow/Blue Metro links" },
      { area: "South Delhi / Gurugram / Airport", bestStation: "NZM or DEC", note: "Saves 40+ mins compared to crossing central traffic" },
      { area: "East Delhi / Noida / Vaishali", bestStation: "ANVT or GZB", note: "Direct access for eastbound UP/Bihar/Bengal trains" },
    ],
    foodAndStay: "Try Old Delhi parathas & chaat near DLI, South Indian & cafes in Connaught Place near NDLS. Budget stays cluster around Paharganj (NDLS); mid-range & business hotels line Aerocity, Karol Bagh, and South Delhi.",
  },
  mumbai: {
    busStands: [
      { name: "Mumbai Central MSRTC Depot", near: "MMCT (walkable)", routes: "Pune, Nashik, Shirdi, Surat, Konkan Shivneri buses" },
      { name: "Dadar TT Bus Hub", near: "DR (600 m)", routes: "Frequent Pune Shivneri AC buses & express coaches" },
      { name: "Kurla Nehru Nagar ST Stand", near: "LTT (2 km)", routes: "Konkan, Satara, Kolhapur, and Maharashtra routes" },
    ],
    temples: [
      { name: "Siddhivinayak Temple (Prabhadevi)", near: "DR (1.8 km)", note: "Mumbai's most revered Ganesh temple" },
      { name: "Mahalaxmi Temple & Haji Ali", near: "MMCT (2.5 km)", note: "Sea-facing historic shrines in South Mumbai" },
      { name: "Mumbadevi Temple", near: "CSMT (2.2 km)", note: "Patron goddess temple in Zaveri Bazaar" },
    ],
    mallsAndMarkets: [
      { name: "Colaba Causeway & Crawford Market", near: "CSMT (1.5–3 km)", note: "Iconic street shopping, cafes, and heritage architecture" },
      { name: "Phoenix Palladium (Lower Parel)", near: "MMCT / DR (3.5 km)", note: "Flagship luxury mall and dining destination" },
      { name: "Phoenix Marketcity (Kurla)", near: "LTT (3.5 km)", note: "Large suburban mall near airport and LTT" },
    ],
    areas: [
      { area: "South Mumbai / Fort / Colaba", bestStation: "CSMT or MMCT", note: "Heritage business core and Marine Drive" },
      { area: "Bandra / Andheri / BKC / Airport", bestStation: "BDTS or LTT", note: "Closest terminals to BOM airport and western suburbs" },
      { area: "Navi Mumbai / Vashi / Kharghar", bestStation: "PNVL", note: "Ideal for Konkan, Goa, and Pune trains" },
    ],
    foodAndStay: "Don't miss vada pav, pav bhaji, and Irani cafes near CSMT & Fort. Business stays cluster around BKC, Andheri East, and Nariman Point; budget lodges are near Dadar and Colaba.",
  },
  kolkata: {
    busStands: [
      { name: "Esplanade (Dharmatala) Bus Terminus", near: "HWH (3.5 km) / SDAH (2.5 km)", routes: "North Bengal, Digha, Siliguri, Odisha, and Bihar buses" },
      { name: "Babughat & Howrah Maidan Stands", near: "HWH (1–2 km)", routes: "Inter-district West Bengal & Jharkhand coaches" },
      { name: "Karunamoyee (Salt Lake) ISBT", near: "SDAH (8 km)", routes: "International Dhaka & North Bengal AC Volvo services" },
    ],
    temples: [
      { name: "Dakshineswar Kali Temple", near: "KOAA (9 km) / HWH (12 km)", note: "Iconic riverside temple linked by Blue Line Metro" },
      { name: "Kalighat Kali Temple", near: "SDAH (6 km)", note: "One of the 51 Shakti Peethas in South Kolkata" },
      { name: "Belur Math", near: "HWH (6 km)", note: "Serene Ramakrishna Mission headquarters on the Hooghly" },
    ],
    mallsAndMarkets: [
      { name: "New Market (Hogg Market) & Park Street", near: "SDAH (3 km)", note: "Historic arcade shopping and classic Kolkata bakeries" },
      { name: "South City Mall & Quest Mall", near: "SDAH (5–8 km)", note: "Modern shopping, dining, and multiplex centres" },
      { name: "College Street (Boi Para)", near: "SDAH (2 km)", note: "Asia's largest second-hand book market & Coffee House" },
    ],
    areas: [
      { area: "Central Kolkata / Park Street / Esplanade", bestStation: "SDAH or HWH (via Green Metro)", note: "Hotels, heritage dining, and direct Metro access" },
      { area: "Salt Lake / New Town / Airport", bestStation: "SDAH or KOAA", note: "IT hubs and fastest road transfer to CCU airport" },
      { area: "Howrah / Shibpur / Santragachi", bestStation: "HWH or SHM", note: "West bank access without crossing the Hooghly" },
    ],
    foodAndStay: "Try kathi rolls, Kolkata biryani, mishti doi, and rosogolla around Park Street & Esplanade. Stays near Park Street, Esplanade, and Salt Lake offer easy Metro access to both HWH and SDAH.",
  },
  chennai: {
    busStands: [
      { name: "Kilambakkam (KCBT) Bus Terminus", near: "TBM (8 km)", routes: "Main gateway for South Tamil Nadu, Madurai & Trichy buses" },
      { name: "Koyambedu (CMBT) Bus Terminus", near: "MAS (10 km, Green Metro)", routes: "Bengaluru, Vellore, Tirupati, and Andhra buses" },
      { name: "Madhavaram Mofussil Bus Stand", near: "MAS (11 km)", routes: "Nellore, Vijayawada, and northern Andhra routes" },
    ],
    temples: [
      { name: "Kapaleeshwarar Temple (Mylapore)", near: "MS (6 km)", note: "Classic Dravidian gopuram & historic temple tank" },
      { name: "Parthasarathy Temple (Triplicane)", near: "MS (4 km)", note: "8th-century Pallava temple near Marina Beach" },
      { name: "Vadapalani Murugan Temple", near: "MS / MAS (8 km)", note: "Popular shrine right next to Vadapalani Metro" },
    ],
    mallsAndMarkets: [
      { name: "T. Nagar (Ranganathan Street & Pondy Bazaar)", near: "MS (6 km)", note: "Famous silk saree, gold, and textile shopping hub" },
      { name: "Express Avenue Mall (Royapettah)", near: "MS (3.5 km)", note: "Central Chennai's flagship shopping & food mall" },
      { name: "Phoenix Marketcity (Velachery)", near: "TBM (14 km)", note: "Large South Chennai lifestyle & entertainment mall" },
    ],
    areas: [
      { area: "Central / Egmore / Nungambakkam", bestStation: "MAS or MS", note: "Direct Metro links and top business hotels" },
      { area: "OMR / Velachery / Guindy / Airport", bestStation: "TBM (or MAS via Blue Metro)", note: "IT corridor & airport access" },
      { area: "Anna Nagar / Koyambedu", bestStation: "MAS (via Green Metro)", note: "Residential & western corridor hub" },
    ],
    foodAndStay: "Enjoy filter coffee, crispy dosa, idli-sambar, and Chettinad meals in Mylapore, Triplicane, and Egmore. Egmore & T. Nagar have abundant family and business hotels.",
  },
  bengaluru: {
    busStands: [
      { name: "Kempegowda Bus Station (Majestic)", near: "SBC (walkable)", routes: "KSRTC intercity buses across Karnataka, Kerala, TN & Goa" },
      { name: "Shantinagar TTMC", near: "SBC (5 km)", routes: "Premium AC sleeper buses to Chennai, Hyderabad & Tirupati" },
      { name: "Satellite Bus Stand (Mysuru Road)", near: "SBC (6 km)", routes: "Non-stop buses to Mysuru, Coorg, and Wayanad" },
    ],
    temples: [
      { name: "ISKCON Temple (Rajajinagar)", near: "YPR (2.5 km)", note: "Hilltop marble-and-glass temple complex" },
      { name: "Bull Temple (Basavanagudi)", near: "SBC (5.5 km)", note: "16th-century monolithic Nandi shrine near Lalbagh" },
      { name: "Banashankari & Gavi Gangadhareshwara", near: "SBC (6–8 km)", note: "Historic South Bengaluru rock-cut & goddess temples" },
    ],
    mallsAndMarkets: [
      { name: "Orion Mall (Rajajinagar)", near: "YPR (1.5 km)", note: "Lakeside mall right next to Yesvantpur & ISKCON" },
      { name: "UB City & MG Road / Brigade Road", near: "BNC (3 km) / SBC (4.5 km)", note: "Central luxury dining, cafes, and street shopping" },
      { name: "Phoenix Marketcity (Whitefield)", near: "SMVB (6.5 km)", note: "East Bengaluru's largest mall near ITPL" },
    ],
    areas: [
      { area: "Majestic / Malleswaram / Rajajinagar", bestStation: "SBC or YPR", note: "Direct Purple & Green Metro interchange" },
      { area: "Indiranagar / Whitefield / Marathahalli", bestStation: "SMVB or BNC", note: "East IT corridor — avoids crossing Majestic" },
      { area: "Koramangala / Electronic City", bestStation: "SBC or SMVB", note: "Startup & tech hubs in South-East Bengaluru" },
    ],
    foodAndStay: "Sample benne masala dosa, rava idli, and filter coffee in Basavanagudi & Malleswaram, plus craft cafes in Indiranagar. Stay near MG Road, Indiranagar, or Majestic for seamless Metro travel.",
  },
  hyderabad: {
    busStands: [
      { name: "Mahatma Gandhi Bus Station (MGBS / Imlibun)", near: "KCG (2.5 km) / HYB (4 km)", routes: "One of Asia's largest bus hubs — Telangana, AP, Karnataka & Maharashtra" },
      { name: "Jubilee Bus Station (JBS)", near: "SC (2.5 km)", routes: "North Telangana, Nagpur, and Karimnagar buses" },
    ],
    temples: [
      { name: "Birla Mandir (Naubat Pahad)", near: "HYB (2.5 km)", note: "White marble hilltop temple overlooking Hussain Sagar" },
      { name: "Chilkur Balaji Temple", near: "LPI (22 km)", note: "Famous ancient temple on the city's western outskirts" },
      { name: "Ujjaini Mahakali Temple", near: "SC (1.5 km)", note: "Historic Secunderabad temple celebrated during Bonalu" },
    ],
    mallsAndMarkets: [
      { name: "Laad Bazaar & Charminar Market", near: "HYB / KCG (4–5 km)", note: "Famous lac bangles, pearls, and Old City heritage" },
      { name: "Inorbit Mall & Sarath City Capital Mall", near: "LPI (6–9 km)", note: "HITEC City & Kondapur mega-malls" },
      { name: "GVK One & Irrum Manzil (Panjagutta)", near: "SC / HYB (5–6 km)", note: "Central Banjara Hills shopping & dining" },
    ],
    areas: [
      { area: "Secunderabad / Begumpet / Paradise", bestStation: "SC", note: "Direct Blue & Green Metro access" },
      { area: "Banjara Hills / Jubilee Hills / Abids", bestStation: "HYB or KCG", note: "Central hospitality, hospitals, and shopping" },
      { area: "HITEC City / Gachibowli / Madhapur", bestStation: "LPI", note: "IT corridor — saves 45 mins over Secunderabad" },
    ],
    foodAndStay: "Try Hyderabadi dum biryani, Irani chai with Osmania biscuits, and haleem (seasonal). Business stays cluster in HITEC City & Banjara Hills; convenient transit hotels sit around Secunderabad & Lakdikapul.",
  },
  lucknow: {
    busStands: [
      { name: "Alambagh ISBT", near: "LKO / LJN (3.5 km, Red Metro)", routes: "Modern AC terminal for Delhi, Agra, Kanpur, Varanasi & Prayagraj" },
      { name: "Kaiserbagh Bus Stand", near: "LKO (3.5 km)", routes: "Sitapur, Bareilly, Bahraich, and northern UP routes" },
      { name: "Kamta (Awadh) Bus Station", near: "GTNR (4 km)", routes: "Ayodhya, Gorakhpur, and eastern UP express buses" },
    ],
    temples: [
      { name: "Hanuman Setu Temple", near: "LKO (5 km)", note: "Beloved riverside Hanuman temple near Lucknow University" },
      { name: "Mankameshwar Temple & Chandrika Devi", near: "LKO (5 km)", note: "Ancient Shiva shrine on the Gomti riverbanks" },
      { name: "Bara Imambara & Rumi Darwaza", near: "LKO (6 km)", note: "Iconic Awadhi architectural wonders in Old Lucknow" },
    ],
    mallsAndMarkets: [
      { name: "Hazratganj Market", near: "LKO (3.5 km, Red Metro)", note: "Heritage promenade for chikankari, cafes, and evening walks" },
      { name: "Lulu Mall & Phoenix Palassio", near: "GTNR / LKO (10–12 km)", note: "India's largest-format shopping & dining destinations" },
      { name: "Aminabad & Chowk Bazaar", near: "LKO (3–5 km)", note: "Traditional chikankari embroidery, ittar, and Awadhi cuisine" },
    ],
    areas: [
      { area: "Charbagh / Hazratganj / Aminabad", bestStation: "LKO or LJN", note: "Historic city centre with direct Red Line Metro" },
      { area: "Gomti Nagar / Vibhuti Khand / Indira Nagar", bestStation: "GTNR", note: "Modern hotels, IT parks, and convention centres" },
      { area: "Alambagh / Airport Road", bestStation: "LKO / LJN (via Red Metro)", note: "Fastest link to CCS Airport and Alambagh ISBT" },
    ],
    foodAndStay: "Don't miss Tunday kababi, basket chaat in Hazratganj, kulfi falooda in Aminabad, and winter malai makkhan. Gomti Nagar & Hazratganj offer the best hotel options.",
  },
  pune: {
    busStands: [
      { name: "Swargate MSRTC Bus Stand", near: "PUNE (4.5 km)", routes: "Kolhapur, Satara, Mahabaleshwar, Konkan & Bengaluru buses" },
      { name: "Wakdewadi (Shivajinagar) ST Stand", near: "SVJR (1.5 km)", routes: "Mumbai, Nashik, Shirdi, and Ahmednagar routes" },
      { name: "Pune Station MSRTC Stand", near: "PUNE (walkable)", routes: "Frequent Shivneri AC buses to Mumbai Dadar & Thane" },
    ],
    temples: [
      { name: "Dagadusheth Halwai Ganapati Temple", near: "PUNE (3.5 km)", note: "Pune's iconic Ganesh temple in the historic old city" },
      { name: "Parvati Hill Temple", near: "PUNE (6 km)", note: "17th-century hilltop Peshwa temples with panoramic city views" },
      { name: "Chaturshringi Temple", near: "SVJR (4 km)", note: "Revered hillside goddess temple on Senapati Bapat Road" },
    ],
    mallsAndMarkets: [
      { name: "FC Road, JM Road & Laxmi Road", near: "SVJR / PUNE (3–4 km)", note: "Vibrant student cafes, sarees, and traditional Pune shopping" },
      { name: "Phoenix Marketcity (Viman Nagar)", near: "PUNE (7 km)", note: "Major mall right next to Pune Airport" },
      { name: "Pavillion Mall & Seasons / Amanora", near: "SVJR / HDP (4–5 km)", note: "Modern shopping & dining in West and East Pune" },
    ],
    areas: [
      { area: "Koregaon Park / Camp / Bund Garden", bestStation: "PUNE", note: "Leafy cafes, top hotels, and 10 mins from Pune Jn" },
      { area: "Deccan / Shivajinagar / Aundh / Baner", bestStation: "SVJR or PUNE", note: "West Pune residential & university hub" },
      { area: "Hadapsar / Magarpatta / Kharadi", bestStation: "HDP or PUNE", note: "East Pune IT parks and townships" },
    ],
    foodAndStay: "Try misal pav, Bakarwadi, Shrewsbury biscuits in Camp, and classic South Indian snacks on FC Road. Koregaon Park, Camp, and Viman Nagar are top stay neighbourhoods.",
  },
  ahmedabad: {
    busStands: [
      { name: "Geeta Mandir GSRTC Central Bus Port", near: "ADI (3 km)", routes: "Airport-style modern bus terminal serving all of Gujarat & Rajasthan" },
      { name: "Ranip GSRTC Bus Terminal", near: "SBIB (2.5 km)", routes: "North Gujarat, Mehsana, Ambaji, and Mount Abu buses" },
    ],
    temples: [
      { name: "Swaminarayan Temple (Kalupur)", near: "ADI (1.8 km)", note: "First Swaminarayan temple (1822) with intricate Burma-teak carvings" },
      { name: "Sabarmati Ashram", near: "SBIB (2.5 km)", note: "Mahatma Gandhi's peaceful riverside ashram and museum" },
      { name: "ISKCON & Vaishnodevi Temple (SG Highway)", near: "SBIB / ADI (11–14 km)", note: "Popular modern temples along West Ahmedabad" },
    ],
    mallsAndMarkets: [
      { name: "Law Garden & Manek Chowk", near: "ADI (3–5 km)", note: "Handicraft night market and legendary late-night street food square" },
      { name: "Palladium Ahmedabad & Alpha One (Ahmedabad One)", near: "ADI / SBIB (8–10 km)", note: "Premier West Ahmedabad shopping & entertainment malls" },
      { name: "Sindhu Bhavan Road & CG Road", near: "ADI / SBIB (6–10 km)", note: "Modern cafes, boutiques, and dining corridors" },
    ],
    areas: [
      { area: "Kalupur / Ashram Road / Navrangpura", bestStation: "ADI", note: "Central commercial belt with direct Blue Line Metro" },
      { area: "Sabarmati / Chandkheda / Gandhinagar", bestStation: "SBIB", note: "North-West corridor and Narendra Modi Stadium access" },
      { area: "Maninagar / Kankaria", bestStation: "MAN or ADI", note: "South Ahmedabad residential & lakefront zone" },
    ],
    foodAndStay: "Enjoy Gujarati thali, khaman dhokla, fafda-jalebi, and Manek Chowk street snacks. Ashram Road, Navrangpura, and SG Highway offer the widest choice of business and family hotels.",
  },
  kanpur: {
    busStands: [
      { name: "Jhakarkati ISBT (Shaheed Major Salman Khan)", near: "CNB (1.5 km)", routes: "Main UP Roadways hub for Lucknow, Delhi, Prayagraj, Jhansi & Agra" },
      { name: "Chunniganj / Fazalganj Stands", near: "CPA (2–3 km)", routes: "Farrukhabad, Kannauj, and regional district buses" },
    ],
    temples: [
      { name: "JK Temple (Radhakrishna Temple)", near: "CNB (6 km)", note: "Stunning white-marble architectural landmark surrounded by gardens" },
      { name: "Anandeshwar Temple (Parmat Ghat)", near: "CNB (4.5 km)", note: "Revered Shiva temple on the banks of the River Ganga" },
      { name: "ISKCON Temple (Bithoor Road)", near: "CNB (13 km)", note: "Grand spiritual complex on the road to historic Bithoor" },
    ],
    mallsAndMarkets: [
      { name: "Z Square Mall (Bada Chauraha)", near: "CNB (3 km)", note: "Kanpur's largest shopping mall, food court, and cinema hub" },
      { name: "Naveen Market & Birhana Road", near: "CNB (2.5 km)", note: "Popular local shopping, leather goods, and jewellery market" },
      { name: "Rave 3 & Rave Moti Malls", near: "CNB (5–6 km)", note: "Family shopping and dining in Civil Lines & Rawatpur" },
    ],
    areas: [
      { area: "Civil Lines / Mall Road / Cantt", bestStation: "CNB (Cantt Side)", note: "Top hotels, quiet roads, and easiest cab entry to PF 10" },
      { area: "Swaroop Nagar / Kakadeo / Kalyanpur", bestStation: "CNB or CPA", note: "Residential, IIT Kanpur, and coaching hubs" },
      { area: "Govind Nagar / Kidwai Nagar / Barra", bestStation: "GOY or CNB", note: "South Kanpur residential belt near Govindpuri station" },
    ],
    foodAndStay: "Try Thaggu ke Laddu, classic Kanpur chaat at Birhana Road, and winter makkhan malai. Mall Road and Civil Lines have the best business and family hotels just 10 minutes from CNB.",
  },
};

export const RAILWAY_HELPLINES = [
  { number: "139", label: "RailMadad & Enquiry", detail: "24/7 PNR, train timing, medical & cleanliness assistance" },
  { number: "182", label: "RPF Security", detail: "On-train & platform passenger security helpline" },
  { number: "112", label: "National Emergency", detail: "Police, fire, and ambulance across India" },
];
