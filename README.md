# Rail Junction

Rail Junction is a centralized railway tracking web application that provides a unified, real-time view of railway operations, train movements, and journey status. It enables users to monitor train locations, track schedules, view arrival and departure updates, and access essential railway information through a single intuitive dashboard

One page webapp to check train **seat availability** and **live running status**. No login.
Station names and codes are real. Live numbers come from [RailCore](https://railcore.tech), a licensed API with a free personal plan

PNR status is **not** on that free plan. This app does not invent PNR results and does not call unofficial railway websites.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:4010

## Turn on live trains and seat numbers

1. Create a free key at https://railcore.tech (no card). The free plan is for personal use: 500 requests a month.
2. Copy `.env.example` to `.env.local` and set `RAILCORE_API_KEY`.
3. Restart `npm run dev`.

The key stays on the server. It is not sent to the browser.

Station search works without a key. It uses the DataMeet station list (about 9,000 real codes): https://github.com/datameet/railways (CC0). The list is older than the railway's current codes. Mumbai Central is `BCT` in it, but `BCT` found no trains in a live test and `MMCT` worked, so `lib/stations.js` swaps it. If a search finds nothing for a station you expect, its code may be retired. Add it to `CODE_FIXES` in `lib/stations.js`, or type the current code by hand.

Seat availability has two options. **Search by route** lists every train between two stations, including trains that start or stop at any other station in the same city (RailCore `match=city`). Each row shows the stations that train actually uses. **Specific train** takes a train, a boarding station and a destination station, and shows only that train (`/api/availability` with `train=`). Both use one request from the monthly allowance. A **Quota** menu (General, Ladies, Lower Berth/Sr. Citizen, Person with Disability, Duty Pass, Tatkal, Premium Tatkal) chooses which quota is searched; it is sent as `quota=` and defaults to General. The fare breakup uses the same quota as the search.

The **EMU / local trains** tab (`/api/emu?from=GZB&to=NDLS`) lists EMU and MEMU locals between two stations. RailCore's route search only returns reserved trains, so locals start from the live board of the boarding station: the departures in the next 8 hours. Each local is then checked against its timetable (`/trains/{number}/schedule`), which confirms it reaches the destination station and gives the arrival time. This matters because a local often arrives after the 8-hour window has closed, so it cannot be seen on the destination's board. A local whose timetable lookup fails is left out. The exact two stations are used (no city matching), and there is no quota field. The ordinary second-class fare comes from `/fares/unreserved` and is left out if that lookup fails. A search uses one board, one fare and one timetable per local found, up to 7. The Free plan allows 10 requests a minute and 100 a day, so the timetables and the fare are cached for a day (successful answers only): a repeat search for the same stations costs only the live board. The lookups run one at a time, because bursts were refused. For another date (`&date=`) the same trains are kept when their timetable says they run that weekday, and each one's running days are shown. Trains with no published running days are always listed. Other times of day are not shown for a future date.

Station explorer (`/api/station-board`) reads RailCore's live station board for one station: every train due in the last 2 and next 8 hours. It shows what leaves in the next 4 hours and four counts (on the board, start here, end here, pass through). Click a count to list those trains with platform and delay. Each station uses one request. RailCore has no full-day timetable per station, so the counts cover this live window only.

The home page ends with **Today's rail news**: ten top Indian Railways stories from the last 24 hours (`/api/news`), in a swipeable row with no visible scrollbar and arrow buttons. They come from Google News' public RSS feed, so no key is needed and it uses none of the RailCore allowance. The stories are rendered into the page HTML (with an ItemList of NewsArticle for search engines) and refreshed every few minutes. Google's terms limit that feed to personal, non-commercial use, so switch to a licensed news API before opening the site to the public.

Each availability chip shows the fare under the seat status, taken from the same availability request, so it costs nothing extra. Hovering the fare shows the itemised breakup (base fare, reservation, GST and so on) from `/api/fare-breakup`. That is one more request the first time you hover a given train and class; the answer is remembered until the page is reloaded.

Coach position (`/api/coach-position`) uses RailCore's coach-position endpoint and the train's stop list. Each check uses two requests from the monthly allowance. Changing the station afterwards does not use another request: the list is turned around at each station where the engine changes ends. Not every train has a published coach list, and RailCore then answers that none is available.

If you type a complete 5 digit train number that is not in the built-in list, the app asks RailCore for that one train (`/api/trains`, one request, about half a second after you stop typing) and remembers the answer until the page is reloaded. Partial numbers and names only use the built-in list.

Train name suggestions use the DataMeet train list too (about 5,100 trains, `lib/data/trains.json`). It is older than today's timetable, so newer trains (for example Vande Bharat) may be missing from the suggestions. Type their 4 or 5 digit number instead. The coloured train number shows the train type. It comes from the list's type code, or from the name and number series when a train is not in the list, so treat it as a guide.

## Layout

```
app/page.js            the single page
app/theme.js           Material UI theme (colours, light and dark)
app/providers.jsx      Material UI setup
app/components/        the cards and shared pieces
app/api/               availability, fare-breakup, station-board, pnr, live-status, trains, coach-position
lib/data/stations.json real station codes
lib/providers/live.js  RailCore calls
```

## Styling

Styling uses Material UI components and its `styled()` (emotion) helper. There is no Tailwind or other CSS framework. Colours for seat status, train type and coach type live in `app/theme.js`. Light and dark follow the system setting.

Not affiliated with IRCTC, Indian Railways, or RailCore.
