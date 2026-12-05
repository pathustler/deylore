export type ThemeKey = "modern" | "broadsheet" | "tabloid" | "vintage" | "pastel" | "gazette";

export type Persona = {
  id: string;
  name: string;
  first: string;
  initials: string;
  age: number;
  location: string;
  city: string;
  bio: string;
  tags: string[];
  tone: string;
  theme: ThemeKey;
  themeLabel: string;
  paper: string;
  pages: number;
  delivery: string;
  /** Top focus, in order: headline, category news, games, comic. `uses` indexes into tags. */
  focus: { value: string; uses: number[] }[];
  headline: {
    kicker: string;
    title: string;
    deck: string;
    why: string;
    /** Optional extras used by the 1900s broadsheet theme. */
    decks?: string[];
    body?: string[];
    caption?: string;
    /** Optional extras used by the tabloid theme. */
    banner?: string;
    teasers?: { a: string; b: string; page: number }[];
  };
  category: { section: string; items: { h: string; b: string }[] };
  game: { kind: "crossword" | "sudoku" | "words"; title: string; sub: string; grid: string[] };
  comic: { title: string; sub: string };
};

export const PERSONAS: Persona[] = [
  {
    id: "priya",
    name: "Priya Raghavan",
    first: "Priya",
    initials: "PR",
    age: 29,
    location: "Bengaluru, India",
    city: "Bengaluru",
    bio: "Product manager at a logistics start-up. Reads on the 7:40 metro and wants the signal, not the scroll.",
    tags: ["AI & chips", "Start-ups", "Cricket", "Filter coffee", "Short reads"],
    tone: "Pragmatic",
    theme: "modern",
    themeLabel: "Modern editorial magazine",
    paper: "The 7:40 Brief",
    pages: 6,
    delivery: "Digital, with a printed Friday edition",
    focus: [
      { value: "AI and semiconductors", uses: [0, 4] },
      { value: "Start-ups and funding", uses: [1] },
      { value: "Mini crossword", uses: [3] },
      { value: "Pepper&Carrot", uses: [1] },
    ],
    headline: {
      kicker: "Technology & AI",
      title: "Namma Metro Extension Has Bengaluru’s Tech Corridor Rethinking the Commute",
      deck: "What shorter journeys mean for start-ups deciding on office days and where to hire.",
      why: "Selected because you follow Bengaluru start-ups and prefer short reads.",
    },
    category: {
      section: "Business & start-ups",
      items: [
        { h: "Bagmane to Whitefield: where start-ups are leasing now", b: "Rents per square foot and the floor plans teams are choosing." },
        { h: "Silk Board and the cost of an hour", b: "What a lost commute hour costs a team of fifty, in ₹ lakh." },
        { h: "Chinnaswamy under lights", b: "Five overs that decided the evening." },
        { h: "Koramangala café chain closes a seed round", b: "Filter coffee, six outlets and a plan to double." },
      ],
    },
    game: { kind: "crossword", title: "Mini crossword", sub: "Difficulty: Medium", grid: ["S.A#M", "PIVOT", "R.N#A", "I.T#R", "NEXT#"] },
    comic: { title: "Pepper&Carrot", sub: "Episode 3: The Secret Ingredients, by David Revoy (CC BY 4.0)" },
  },
  {
    id: "mateo",
    name: "Mateo Álvarez",
    first: "Mateo",
    initials: "MA",
    age: 16,
    location: "Mexico City, Mexico",
    city: "Mexico City",
    bio: "Sophomore who games until the lights go off. Wants release dates, patch notes and the football scores, fast.",
    tags: ["Gaming", "Liga MX", "Speedruns", "Anime", "Music drops"],
    tone: "Fun and entertaining",
    theme: "tabloid",
    themeLabel: "Superhero-inspired tabloid",
    paper: "Daily Respawn",
    pages: 6,
    delivery: "Digital only",
    focus: [
      { value: "Upcoming game releases", uses: [0, 2] },
      { value: "Football and music", uses: [1, 4] },
      { value: "Word challenge", uses: [0] },
      { value: "Pepper&Carrot", uses: [0, 3] },
    ],
    headline: {
      kicker: "Videojuegos",
      title: "Mexico City Studios Are Having a Moment, and Their Games Show It",
      deck: "Indie teams in Roma and Condesa are shipping, and players are noticing.",
      why: "Selected because you track releases and speedruns.",
      banner: "Level Up!",
      teasers: [
        { a: "Studios Tease", b: "SURPRISE DROP", page: 3 },
        { a: "Derby Tickets Gone", b: "IN MINUTES", page: 8 },
      ],
    },
    category: {
      section: "Fútbol & música",
      items: [
        { h: "Clásico Capitalino sells out the Azteca in hours", b: "Three minutes, two goals, one very loud stadium." },
        { h: "Cumbia, rock and reggaeton: this week’s drops", b: "Four new releases, ranked by replay value." },
        { h: "Metro tips for match night", b: "Which line to take, and which exit to avoid." },
        { h: "Taco stands near the Azteca add a pre-match menu", b: "Cheap, fast and ready before kick-off." },
      ],
    },
    game: { kind: "words", title: "Word challenge", sub: "Five letters, six tries", grid: ["SPAWN", "QUEST", "GAMER", "     ", "     "] },
    comic: { title: "Pepper&Carrot", sub: "Episode 4: Stroke of Genius, by David Revoy (CC BY 4.0)" },
  },
  {
    id: "sophie",
    name: "Sophie Tran",
    first: "Sophie",
    initials: "ST",
    age: 24,
    location: "Sydney, Australia",
    city: "Sydney",
    bio: "PhD student in marine science. Wants research that's explained properly, and a break from it on Sundays.",
    tags: ["Marine science", "Climate policy", "Formula 1", "Open-water swimming", "Long reads"],
    tone: "Analytical",
    theme: "gazette",
    themeLabel: "Fantasy gazette, black and white, moving photographs",
    paper: "The Tidewater Gazette",
    pages: 8,
    delivery: "Digital and printed weekends",
    focus: [
      { value: "Science and research", uses: [0, 4] },
      { value: "Climate and policy", uses: [1] },
      { value: "Sudoku, hard", uses: [2] },
      { value: "Pepper&Carrot", uses: [0] },
    ],
    headline: {
      kicker: "Science & research",
      title: "Sydney’s Kelp Forests Show Slow Recovery as New Surveys Land",
      deck: "A decade of coastal surveys, read carefully: what has changed and what is still unknown.",
      why: "Selected because you follow marine science and prefer long reads.",
    },
    category: {
      section: "Climate & coast",
      items: [
        { h: "Rock pools meet rising seas: Bronte to Coogee", b: "How councils are weighing sea-level projections." },
        { h: "The pit-lane strategy nobody expected", b: "The Melbourne Grand Prix, read through the numbers." },
        { h: "Open-water season: Bondi to Bronte", b: "Currents, tides and what to check first." },
        { h: "Research vessel leaves Sydney Harbour for a month at sea", b: "What the crew will sample along the coast." },
      ],
    },
    game: { kind: "sudoku", title: "Sudoku", sub: "Difficulty: Hard", grid: ["5....8...", ".7..9.34.", "..83..5..", ".59.614..", "..68..7.1", "..392....", ".......8.", "......6.5", "......1.9"] },
    comic: { title: "Pepper&Carrot", sub: "Episode 7: The Wish, by David Revoy (CC BY 4.0)" },
  },
  {
    id: "amara",
    name: "Amara Okafor",
    first: "Amara",
    initials: "AO",
    age: 34,
    location: "Lagos, Nigeria",
    city: "Lagos",
    bio: "Runs an agri-trading business and invests on the side. Needs markets, currencies and clear numbers by 6 a.m.",
    tags: ["Markets & FX", "Agri-business", "Fintech", "Afrobeats", "Super Eagles"],
    tone: "Analytical",
    theme: "vintage",
    themeLabel: "Vintage newspaper",
    paper: "The Lagos Ledger",
    pages: 6,
    delivery: "Printed daily, digital archive",
    focus: [
      { value: "Currency and commodity moves", uses: [0, 1] },
      { value: "Fintech and trade", uses: [2] },
      { value: "Market mind: word puzzle", uses: [0] },
      { value: "Pepper&Carrot", uses: [0, 3] },
    ],
    headline: {
      kicker: "Business & finance",
      title: "Cocoa and Naira Pull in Opposite Directions This Week",
      deck: "What exporters moving goods through Apapa should watch before the next settlement date.",
      why: "Selected because you follow FX and agri-business.",
    },
    category: {
      section: "Fintech & trade",
      items: [
        { h: "Mobile payments reach Balogun Market stalls", b: "Small traders, instant settlement, and the fees underneath." },
        { h: "Apapa freight: the corridor that moved", b: "Port delays and what they do to margins, in ₦ per container." },
        { h: "Lagos weekend: the Afrobeats chart", b: "Five tracks crossing borders." },
        { h: "Naira holds steady against the dollar, for now", b: "Three views from the Lagos trading floor." },
      ],
    },
    game: { kind: "words", title: "Market mind", sub: "Five letters, six tries", grid: ["YIELD", "TREND", "STOCK", "     ", "     "] },
    comic: { title: "Pepper&Carrot", sub: "Episode 2: Rainbow Potions, by David Revoy (CC BY 4.0)" },
  },
  {
    id: "hannah",
    name: "Hannah Müller",
    first: "Hannah",
    initials: "HM",
    age: 42,
    location: "Berlin, Germany",
    city: "Berlin",
    bio: "Mother of two and part-time architect. Wants the good news, local life, something for dinner and a puzzle with the kids.",
    tags: ["Local news", "Climate solutions", "Family recipes", "Cycling", "Kids' puzzles"],
    tone: "Optimistic",
    theme: "pastel",
    themeLabel: "Pastel and minimalist",
    paper: "Kiez Morgen",
    pages: 6,
    delivery: "Printed Saturdays, digital daily",
    focus: [
      { value: "Local and good news", uses: [0, 1] },
      { value: "Family and lifestyle", uses: [2, 3] },
      { value: "Sudoku, easy", uses: [4] },
      { value: "Pepper&Carrot", uses: [4] },
    ],
    headline: {
      kicker: "Local news",
      title: "New Cycle Lane in Neukölln Opens Early and Commuters Are Already Using It",
      deck: "A neighbourhood project finishes ahead of schedule, with room for cargo bikes.",
      why: "Selected because you follow Berlin local news and cycling.",
    },
    category: {
      section: "Family & lifestyle",
      items: [
        { h: "Dinner in thirty minutes from the Maybachufer market", b: "Three recipes that survive a Tuesday, under €15." },
        { h: "Balkonkraftwerk: balcony solar finds new tenants", b: "Mieter join in, and the sums work." },
        { h: "Weekend plan: Tempelhofer Feld", b: "Free events near you, from kites to a Flohmarkt." },
        { h: "Kita places open for autumn: how to apply", b: "A short guide for Berlin parents." },
      ],
    },
    game: { kind: "sudoku", title: "Sudoku", sub: "Difficulty: Easy", grid: ["...8.357.", "..97512..", "7.3249..6", ".1..87.92", "4..3.2.57", "67....318", "5.7.2..34", "9.64.....", ".4...8..."] },
    comic: { title: "Pepper&Carrot", sub: "Episode 5: Special Holiday Episode, by David Revoy (CC BY 4.0)" },
  },
  {
    id: "walter",
    name: "Walter Hughes",
    first: "Walter",
    initials: "WH",
    age: 71,
    location: "Leeds, United Kingdom",
    city: "Leeds",
    bio: "Retired teacher with an allotment and strong views on the cricket. Wants his paper on the mat, and the cryptic done by ten.",
    tags: ["Local news", "Politics", "Cricket", "Gardening", "Cryptic crossword"],
    tone: "Neutral",
    theme: "broadsheet",
    themeLabel: "Broadsheet, 1900s black and white",
    paper: "The Yorkshire Morning Post",
    pages: 12,
    delivery: "Printed daily, delivered to the door",
    focus: [
      { value: "Politics and current affairs", uses: [1] },
      { value: "Local news and cricket", uses: [0, 2] },
      { value: "Cryptic crossword", uses: [4] },
      { value: "Pepper&Carrot", uses: [3] },
    ],
    headline: {
      kicker: "Current affairs",
      title: "Leeds Council Budget Carried After Long Debate; Two Amendments Adopted, Library Hours Spared",
      deck: "What was agreed, what was dropped, and what residents will notice first.",
      why: "Selected because you follow politics and local news, in a neutral tone.",
      decks: ["Opposition Protests Cuts", "Library Hours Spared By Narrow Vote", "Rates To Rise Two Per Cent In April"],
      body: [
        "LEEDS, Dec. 5.—The City Council, sitting in the Civic Hall until a late hour last evening, adopted the estimates for the coming year by forty-one votes to thirty-three, after a debate which at times grew warm.",
        "Two amendments were carried. The first restored the hours of the central library; the second deferred the proposed increase in market tolls. The Lord Mayor, from the chair, appealed for moderation on both sides of the chamber.",
      ],
      caption: "The Civic Hall, Leeds, where the Council sat until a late hour",
    },
    category: {
      section: "Local news & cricket",
      items: [
        { h: "Yorkshire hold on for a draw at Headingley", b: "A rain-affected afternoon and a stubborn last wicket." },
        { h: "Allotment waiting list falls for the first time", b: "Why plots are opening up across Leeds." },
        { h: "Bus timetable changes from Monday", b: "Routes into the city centre, and what replaces them." },
        { h: "Letters: the state of Leeds pavements", b: "Readers write in about the council’s repairs." },
      ],
    },
    game: { kind: "crossword", title: "Cryptic crossword", sub: "Difficulty: Moderate", grid: ["G.R#T", "ROSES", "A.D#U", "P.E#B", "ALOE#"] },
    comic: { title: "Pepper&Carrot", sub: "Episode 3: The Secret Ingredients, by David Revoy (CC BY 4.0)" },
  },
];
