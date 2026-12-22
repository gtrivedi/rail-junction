// Approximate coordinates for major Indian Railways stations across India.
// Used 100% locally in the browser for "Stations near me" — user location never leaves the device.

export const STATION_COORDS = [
  // Delhi NCR & Haryana
  { code: "NDLS", name: "New Delhi", lat: 28.6429, lng: 77.2191 },
  { code: "DLI", name: "Old Delhi Junction", lat: 28.6619, lng: 77.2279 },
  { code: "NZM", name: "Hazrat Nizamuddin", lat: 28.5887, lng: 77.2512 },
  { code: "ANVT", name: "Anand Vihar Terminal", lat: 28.6488, lng: 77.3156 },
  { code: "DEE", name: "Delhi Sarai Rohilla", lat: 28.6632, lng: 77.1846 },
  { code: "DEC", name: "Delhi Cantonment", lat: 28.6104, lng: 77.1228 },
  { code: "GZB", name: "Ghaziabad Junction", lat: 28.6531, lng: 77.4294 },
  { code: "GGN", name: "Gurugram", lat: 28.4894, lng: 77.0114 },
  { code: "FDB", name: "Faridabad", lat: 28.3991, lng: 77.3075 },
  { code: "BNW", name: "Bhiwani Junction", lat: 28.8037, lng: 76.1319 },
  { code: "UMB", name: "Ambala Cantt Junction", lat: 30.3372, lng: 76.8286 },
  { code: "CDG", name: "Chandigarh Junction", lat: 30.7016, lng: 76.8219 },
  // Uttar Pradesh & Uttarakhand
  { code: "CNB", name: "Kanpur Central", lat: 26.4539, lng: 80.3512 },
  { code: "CPA", name: "Kanpur Anwarganj", lat: 26.4631, lng: 80.3266 },
  { code: "LKO", name: "Lucknow Charbagh NR", lat: 26.8318, lng: 80.9191 },
  { code: "LJN", name: "Lucknow Junction NER", lat: 26.8304, lng: 80.9163 },
  { code: "GTNR", name: "Gomti Nagar", lat: 26.8617, lng: 81.0079 },
  { code: "PRYJ", name: "Prayagraj Junction", lat: 25.4461, lng: 81.8294 },
  { code: "BSB", name: "Varanasi Junction", lat: 25.3268, lng: 82.9866 },
  { code: "GKP", name: "Gorakhpur Junction", lat: 26.7595, lng: 83.3812 },
  { code: "AGC", name: "Agra Cantt", lat: 27.1574, lng: 77.9896 },
  { code: "MTJ", name: "Mathura Junction", lat: 27.4765, lng: 77.6742 },
  { code: "FBD", name: "Farrukhabad Junction", lat: 27.3869, lng: 79.5838 },
  { code: "VGLJ", name: "Virangana Lakshmibai Jhansi", lat: 25.4472, lng: 78.5546 },
  { code: "DDN", name: "Dehradun", lat: 30.3137, lng: 78.0332 },
  { code: "HW", name: "Haridwar Junction", lat: 29.9479, lng: 78.1558 },
  // Maharashtra & Goa
  { code: "CSMT", name: "Chhatrapati Shivaji Maharaj Terminus", lat: 18.9398, lng: 72.8355 },
  { code: "MMCT", name: "Mumbai Central", lat: 18.9696, lng: 72.8194 },
  { code: "LTT", name: "Lokmanya Tilak Terminus", lat: 19.0700, lng: 72.8913 },
  { code: "BDTS", name: "Bandra Terminus", lat: 19.0626, lng: 72.8412 },
  { code: "DR", name: "Dadar Central", lat: 19.0178, lng: 72.8432 },
  { code: "TNA", name: "Thane", lat: 19.1860, lng: 72.9759 },
  { code: "PNVL", name: "Panvel Junction", lat: 18.9899, lng: 73.1205 },
  { code: "PUNE", name: "Pune Junction", lat: 18.5289, lng: 73.8744 },
  { code: "SVJR", name: "Shivajinagar", lat: 18.5318, lng: 73.8515 },
  { code: "NGP", name: "Nagpur Junction", lat: 21.1520, lng: 79.0888 },
  { code: "NK", name: "Nashik Road", lat: 19.9482, lng: 73.8423 },
  { code: "MAO", name: "Madgaon Junction (Goa)", lat: 15.2683, lng: 73.9697 },
  // West Bengal, Bihar, Jharkhand, Odisha, Assam
  { code: "HWH", name: "Howrah Junction", lat: 22.5839, lng: 88.3426 },
  { code: "SDAH", name: "Sealdah", lat: 22.5675, lng: 88.3703 },
  { code: "KOAA", name: "Kolkata Chitpur", lat: 22.6012, lng: 88.3831 },
  { code: "SHM", name: "Shalimar", lat: 22.5579, lng: 88.3168 },
  { code: "NJP", name: "New Jalpaiguri", lat: 26.6852, lng: 88.4426 },
  { code: "PNBE", name: "Patna Junction", lat: 25.6032, lng: 85.1376 },
  { code: "GAYA", name: "Gaya Junction", lat: 24.8037, lng: 84.9994 },
  { code: "RNC", name: "Ranchi Junction", lat: 23.3510, lng: 85.3359 },
  { code: "BBS", name: "Bhubaneswar", lat: 20.2666, lng: 85.8436 },
  { code: "PURI", name: "Puri", lat: 19.8087, lng: 85.8390 },
  { code: "GHY", name: "Guwahati", lat: 26.1820, lng: 91.7507 },
  // South India (TN, Karnataka, Telangana, AP, Kerala)
  { code: "MAS", name: "MGR Chennai Central", lat: 13.0827, lng: 80.2755 },
  { code: "MS", name: "Chennai Egmore", lat: 13.0782, lng: 80.2617 },
  { code: "TBM", name: "Tambaram", lat: 12.9258, lng: 80.1180 },
  { code: "CBE", name: "Coimbatore Junction", lat: 10.9969, lng: 76.9667 },
  { code: "MDU", name: "Madurai Junction", lat: 9.9195, lng: 78.1103 },
  { code: "SBC", name: "KSR Bengaluru City", lat: 12.9784, lng: 77.5716 },
  { code: "YPR", name: "Yesvantpur Junction", lat: 13.0238, lng: 77.5504 },
  { code: "SMVB", name: "SMVT Bengaluru", lat: 13.0001, lng: 77.6410 },
  { code: "BNC", name: "Bengaluru Cantonment", lat: 12.9936, lng: 77.5982 },
  { code: "MYS", name: "Mysuru Junction", lat: 12.3156, lng: 76.6458 },
  { code: "SC", name: "Secunderabad Junction", lat: 17.4344, lng: 78.5013 },
  { code: "HYB", name: "Hyderabad Deccan", lat: 17.3924, lng: 78.4673 },
  { code: "KCG", name: "Kacheguda", lat: 17.3865, lng: 78.4991 },
  { code: "LPI", name: "Lingampalli", lat: 17.4836, lng: 78.3168 },
  { code: "BZA", name: "Vijayawada Junction", lat: 16.5186, lng: 80.6199 },
  { code: "VSKP", name: "Visakhapatnam Junction", lat: 17.7222, lng: 83.2896 },
  { code: "TPTY", name: "Tirupati", lat: 13.6288, lng: 79.4192 },
  { code: "ERS", name: "Ernakulam Junction", lat: 9.9693, lng: 76.2913 },
  { code: "TVC", name: "Thiruvananthapuram Central", lat: 8.4875, lng: 76.9525 },
  // West, Central & North India (Gujarat, Rajasthan, MP, Punjab, J&K)
  { code: "ADI", name: "Ahmedabad Junction", lat: 23.0268, lng: 72.6010 },
  { code: "SBIB", name: "Sabarmati BG", lat: 23.0774, lng: 72.5877 },
  { code: "ST", name: "Surat", lat: 21.2049, lng: 72.8411 },
  { code: "BRC", name: "Vadodara Junction", lat: 22.3106, lng: 73.1809 },
  { code: "JP", name: "Jaipur Junction", lat: 26.9196, lng: 75.7878 },
  { code: "JU", name: "Jodhpur Junction", lat: 26.2838, lng: 73.0226 },
  { code: "UDZ", name: "Udaipur City", lat: 24.5688, lng: 73.6997 },
  { code: "BPL", name: "Bhopal Junction", lat: 23.2673, lng: 77.4133 },
  { code: "INDB", name: "Indore Junction", lat: 22.7177, lng: 75.8682 },
  { code: "JBP", name: "Jabalpur", lat: 23.1656, lng: 79.9513 },
  { code: "R", name: "Raipur Junction", lat: 21.2569, lng: 81.6296 },
  { code: "ASR", name: "Amritsar Junction", lat: 31.6331, lng: 74.8672 },
  { code: "LDH", name: "Ludhiana Junction", lat: 30.9125, lng: 75.8482 },
  { code: "JAT", name: "Jammu Tawi", lat: 32.7056, lng: 74.8806 },
];

const toRad = (deg) => (deg * Math.PI) / 180;

const haversineKm = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

export const findNearestStations = (lat, lng, limit = 6) =>
  STATION_COORDS.map((station) => ({
    ...station,
    distanceKm: Math.round(haversineKm(lat, lng, station.lat, station.lng) * 10) / 10,
  }))
    .sort((a, b) => a.distanceKm - b.distanceKm)
    .slice(0, limit);
