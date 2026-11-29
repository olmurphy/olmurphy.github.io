export type VisitKind = "stay" | "trip";

export interface VisitEntry {
  start: string;
  end?: string;
  isCurrent?: boolean;
  kind: VisitKind;
  role?: string;
  cities?: readonly string[];
  note?: string;
}

export interface SubdivisionVisit {
  name: string;
  displayName?: string;
  visits: readonly VisitEntry[];
}

export interface CountryVisit {
  isoNumeric: string;
  name: string;
  statusLabel?: string;
  period?: string;
  summary: string;
  subdivisionsUrl?: string;
  subdivisions: readonly SubdivisionVisit[];
}

export interface PlacesStatsLabels {
  countries: string;
  subdivisions: string;
  visits: string;
  cities: string;
}

export interface PlacesContent {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  clearSearchAria: string;
  visitedGroupLabel: string;
  allCountriesGroupLabel: string;
  noSearchResults: string;
  worldLabel: string;
  resetLabel: string;
  visitedBadge: string;
  unvisitedBadge: string;
  unvisitedNote: string;
  allSubdivisionsLabel: string;
  subdivisionsHeading: string;
  presentLabel: string;
  currentResidenceLabel: string;
  visitSingular: string;
  visitPlural: string;
  instructions: string;
  directoryHeading: string;
  directorySub: string;
  viewOnMap: string;
  stats: PlacesStatsLabels;
  countries: readonly CountryVisit[];
}

export const PLACES_CONTENT: PlacesContent = {
  title: "Places",
  subtitle:
    "Countries, states, and provinces I have lived in, studied in, or visited.",
  searchPlaceholder: "Search 240+ countries or regions...",
  clearSearchAria: "Clear search",
  visitedGroupLabel: "Visited Countries",
  allCountriesGroupLabel: "All Countries & Territories",
  noSearchResults: "No matching countries found.",
  worldLabel: "World",
  resetLabel: "Reset view",
  visitedBadge: "Visited",
  unvisitedBadge: "Not yet visited",
  unvisitedNote:
    "Haven't visited yet — explore another country from the search bar or click a highlighted region on the map.",
  allSubdivisionsLabel: "All regions",
  subdivisionsHeading: "States & Provinces",
  presentLabel: "Present",
  currentResidenceLabel: "Current Base",
  visitSingular: "visit",
  visitPlural: "visits",
  instructions:
    "Search any country above, scroll or pinch to zoom, or click a highlighted country to inspect states and provinces.",
  directoryHeading: "All Visited Countries & Regions",
  directorySub:
    "Click any country or region to inspect its visit timeline on the map",
  viewOnMap: "Explore on map →",
  stats: {
    countries: "Countries",
    subdivisions: "States & Provinces",
    visits: "Logged Visits & Stays",
    cities: "Cities",
  },
  countries: [
    {
      isoNumeric: "124",
      name: "Canada",
      statusLabel: "Visited · Travel",
      period: "Jul 2025",
      summary:
        "Traveled to Toronto in July 2025 to visit a friend and explore the city.",
      subdivisionsUrl:
        "https://raw.githubusercontent.com/codeforamerica/click_that_hood/master/public/data/canada.geojson",
      subdivisions: [
        {
          name: "Ontario",
          displayName: "Ontario",
          visits: [
            {
              start: "Jul 12, 2025",
              end: "Jul 20, 2025",
              kind: "trip",
              role: "Travel",
              cities: ["Toronto"],
              note: "Visited a friend in Toronto and explored the city.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "044",
      name: "The Bahamas",
      statusLabel: "Visited · Travel",
      period: "Dec 2024",
      summary: "Spent the Christmas holidays in The Bahamas in December 2024.",
      subdivisions: [
        {
          name: "New Providence",
          displayName: "New Providence (Nassau)",
          visits: [
            {
              start: "Dec 22, 2024",
              end: "Dec 28, 2024",
              kind: "trip",
              role: "Holiday Travel",
              cities: ["Nassau"],
              note: "Christmas holiday trip to The Bahamas.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "428",
      name: "Latvia",
      statusLabel: "Visited · Travel",
      period: "Jul 2024",
      summary: "Spent a morning exploring Riga in July 2024.",
      subdivisions: [
        {
          name: "Riga",
          displayName: "Riga",
          visits: [
            {
              start: "Jul 31, 2024",
              end: "Jul 31, 2024",
              kind: "trip",
              role: "Travel",
              cities: ["Riga"],
              note: "Spent a morning walking around Riga.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "578",
      name: "Norway",
      statusLabel: "Visited · Travel",
      period: "Jul 2024",
      summary: "Spent a day exploring Oslo in July 2024.",
      subdivisionsUrl:
        "https://raw.githubusercontent.com/robhop/fylker-og-kommuner/main/Fylker-S.geojson",
      subdivisions: [
        {
          name: "Oslo",
          displayName: "Oslo",
          visits: [
            {
              start: "Jul 30, 2024",
              end: "Jul 30, 2024",
              kind: "trip",
              role: "Travel",
              cities: ["Oslo"],
              note: "Spent a day sightseeing in Oslo.",
            },
          ],
        },
      ],
    },

    {
      isoNumeric: "826",
      name: "United Kingdom",
      statusLabel: "Visited · Travel",
      period: "Feb 2020",
      summary:
        "Visited London and Guildford in February 2020 to see my brother perform in Oklahoma! at the Guildford School of Acting.",
      subdivisionsUrl:
        "https://raw.githubusercontent.com/martinjc/UK-GeoJSON/master/json/administrative/eng/lad.json",
      subdivisions: [
        {
          name: "Guildford",
          displayName: "Guildford (Surrey)",
          visits: [
            {
              start: "Feb 19, 2020",
              end: "Feb 23, 2020",
              kind: "trip",
              role: "Family & Travel",
              cities: ["Guildford"],
              note: "Visited Guildford School of Acting (University of Surrey) to watch my brother perform in the musical Oklahoma!.",
            },
          ],
        },
        {
          name: "City of London",
          displayName: "London",
          visits: [
            {
              start: "Feb 19, 2020",
              end: "Feb 23, 2020",
              kind: "trip",
              role: "Travel",
              cities: ["London"],
              note: "Explored London during a trip to the UK.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "484",
      name: "Mexico",
      statusLabel: "Visited · Travel",
      period: "Mar 2019, Dec 2019, Mar 2020",
      summary:
        "Spent Christmas with family in Los Cabos in 2019 and visited Tijuana for spring break trips in 2019 and 2020.",
      subdivisionsUrl:
        "https://raw.githubusercontent.com/angelnmara/geojson/master/mexicoHigh.json",
      subdivisions: [
        {
          name: "Baja California",
          displayName: "Baja California",
          visits: [
            {
              start: "Mar 2020",
              end: "Mar 2020",
              kind: "trip",
              role: "Spring Break",
              cities: ["Tijuana"],
              note: "Second spring break trip to Tijuana right before the COVID-19 pandemic lockdowns began.",
            },
            {
              start: "Mar 2019",
              end: "Mar 2019",
              kind: "trip",
              role: "Spring Break",
              cities: ["Tijuana"],
              note: "Spring break trip to Tijuana during undergraduate studies at Baylor.",
            },
          ],
        },
        {
          name: "Baja California Sur",
          displayName: "Baja California Sur",
          visits: [
            {
              start: "Dec 23, 2019",
              end: "Dec 29, 2019",
              kind: "trip",
              role: "Holiday Travel",
              cities: ["Los Cabos"],
              note: "Spent the Christmas holidays with family in Los Cabos.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "840",
      name: "United States",
      statusLabel: "Home Country · Lived & Studied",
      period: "1999 – 2025",
      summary:
        "Grew up in the U.S., earned my B.S. in Mathematics and Computer Science at Baylor University, and started my software engineering career in New York.",
      subdivisions: [
        {
          name: "North Carolina",
          visits: [
            {
              start: "Jun 14, 2024",
              end: "Jun 14, 2024",
              kind: "trip",
              role: "Friends & Wedding",
              cities: ["Durham"],
              note: "Toured the Duke University campus with Kun Li during the day and attended Tyler Deering and Lisa's wedding in Durham in the afternoon.",
            },
          ],
        },
        {
          name: "Texas",
          visits: [
            {
              start: "Dec 2026",
              end: "Dec 2026",
              kind: "trip",
              role: "Visit",
              cities: ["Dallas"],
              note: "Holiday trip back to Texas flying into Dallas Love Field.",
            },
            {
              start: "Aug 24, 2025",
              end: "Aug 28, 2025",
              kind: "trip",
              role: "Business Travel",
              cities: ["Dallas"],
              note: "Business trip to Dallas for IBM Consulting.",
            },
            {
              start: "Jun 2, 2025",
              end: "Jun 8, 2025",
              kind: "trip",
              role: "Family Milestone",
              cities: ["Dallas", "Lake Bob Sandlin"],
              note: "Celebrated my brother and sister-in-law's wedding in Dallas and at a Lake Bob Sandlin lake house.",
            },
            {
              start: "Apr 25, 2025",
              end: "Apr 27, 2025",
              kind: "trip",
              role: "Family Milestone",
              cities: ["Dallas"],
              note: "Celebrated my brother's bachelor party in Dallas.",
            },
            {
              start: "Oct 20, 2023",
              end: "Oct 22, 2023",
              kind: "trip",
              role: "Sports & Travel",
              cities: ["Austin"],
              note: "Attended the Formula 1 United States Grand Prix at Circuit of the Americas (COTA) in Austin.",
            },
            {
              start: "Aug 2018",
              end: "May 2022",
              kind: "stay",
              role: "Education",
              cities: ["Waco"],
              note: "B.S. in Mathematics & Computer Science at Baylor University (3.9 GPA), undergraduate TA for Foundations of Mathematics, and Dean's Honor List.",
            },
            {
              start: "Apr 9, 2021",
              end: "Apr 11, 2021",
              kind: "trip",
              role: "Outdoor & Travel",
              cities: ["Concan", "Garner State Park"],
              note: "Weekend hiking and relaxation trip to Garner State Park with undergraduate roommates and friends.",
            },
            {
              start: "Oct 2, 2020",
              end: "Oct 5, 2020",
              kind: "trip",
              role: "Travel",
              cities: ["Hallsville"],
              note: "Visited roommate Cade's family in Hallsville in East Texas.",
            },
          ],
        },
        {
          name: "New York",
          visits: [
            {
              start: "Jun 2022",
              end: "Sep 2025",
              kind: "stay",
              role: "Career",
              cities: ["New York City"],
              note: "Software Engineer at IBM Consulting, developing high-throughput enterprise backend systems and distributed services.",
            },
          ],
        },
        {
          name: "New Jersey",
          visits: [
            {
              start: "2024",
              end: "Sep 2025",
              kind: "stay",
              role: "Residence",
              cities: ["Union City"],
              note: "Lived in Union City across the Hudson River from Manhattan prior to relocating to Shanghai.",
            },
          ],
        },
        {
          name: "California",
          displayName: "California",
          visits: [
            {
              start: "Dec 2026",
              end: "Dec 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Los Angeles"],
              note: "Visited Los Angeles and transited through LAX.",
            },
            {
              start: "May 16, 2025",
              end: "May 18, 2025",
              kind: "trip",
              role: "Retreat & Camp",
              cities: ["Mount Hermon"],
              note: "Attended a Chinese Christian retreat camp at Mount Hermon in the Santa Cruz Mountains.",
            },
            {
              start: "May 5, 2025",
              end: "Jun 1, 2025",
              kind: "stay",
              role: "Remote Work & Travel",
              cities: ["San Francisco", "San Jose", "Silicon Valley"],
              note: "Worked remotely across San Francisco, San Jose, and cities throughout Silicon Valley for nearly a month, catching up with friends and exploring the Bay Area.",
            },
          ],
        },
        {
          name: "District of Columbia",
          displayName: "Washington, D.C.",
          visits: [
            {
              start: "Apr 27, 2025",
              end: "May 2, 2025",
              kind: "trip",
              role: "Visiting Friends",
              cities: ["Washington, D.C."],
              note: "Visited friends Eric Li, Jack LeFavour, and Jared Rutherford across Washington, D.C. and Northern Virginia.",
            },
            {
              start: "Oct 23, 2024",
              end: "Oct 26, 2024",
              kind: "trip",
              role: "Family Trip",
              cities: ["Washington, D.C."],
              note: "Family trip exploring the National Mall, museums, and monuments in Washington, D.C.",
            },
            {
              start: "Feb 2, 2024",
              end: "Feb 4, 2024",
              kind: "trip",
              role: "Visiting Friends",
              cities: ["Washington, D.C."],
              note: "Visited friend Jared Rutherford in Washington, D.C. and Northern Virginia while he was pursuing his master's degree at American University.",
            },
            {
              start: "Apr 7, 2023",
              end: "Apr 9, 2023",
              kind: "trip",
              role: "Travel",
              cities: ["Washington, D.C."],
              note: "Weekend trip to Washington, D.C. with friends.",
            },
          ],
        },
        {
          name: "Virginia",
          visits: [
            {
              start: "Apr 27, 2025",
              end: "May 2, 2025",
              kind: "trip",
              role: "Visiting Friends",
              cities: ["Arlington"], // 可根据实际见面的具体城市补充或修改
              note: "Caught up with friends Eric Li, Jack LeFavour, and Jared Rutherford in Northern Virginia alongside Washington, D.C.",
            },
            {
              start: "Oct 23, 2024",
              end: "Oct 26, 2024",
              kind: "trip",
              role: "Family Trip",
              cities: ["Arlington"], // 可根据实际去的城市修改，如 Alexandria / Fairfax / Shenandoah 等
              note: "Family trip across Northern Virginia alongside Washington, D.C.",
            },
            {
              start: "Feb 2, 2024",
              end: "Feb 4, 2024",
              kind: "trip",
              role: "Visiting Friends",
              cities: ["Arlington"], // 可根据实际见面的具体城市修改
              note: "Visited friend Jared Rutherford across Northern Virginia and Washington, D.C. during his master's program at American University.",
            },
          ],
        },
        {
          name: "Rhode Island",
          visits: [
            {
              start: "Jan 13, 2024",
              end: "Jan 13, 2024",
              kind: "trip",
              role: "Day Trip",
              cities: ["Providence"],
              note: "Day trip to Providence, Rhode Island.",
            },
          ],
        },
        {
          name: "Nevada",
          visits: [
            {
              start: "Dec 26, 2023",
              end: "Dec 29, 2023",
              kind: "trip",
              role: "Family Trip",
              cities: ["Las Vegas"],
              note: "Family trip to Las Vegas exploring the Strip, casinos, and entertainment.",
            },
          ],
        },
        {
          name: "Washington",
          visits: [
            {
              start: "Oct 1, 2023",
              end: "Oct 6, 2023",
              kind: "trip",
              role: "Remote Work & Travel",
              cities: ["Seattle"],
              note: "Worked remotely from Seattle while exploring the city and Pacific Northwest.",
            },
          ],
        },
        {
          name: "Massachusetts",
          visits: [
            {
              start: "Oct 14, 2022",
              end: "Oct 16, 2022",
              kind: "trip",
              role: "Travel",
              cities: ["Boston"],
              note: "Weekend trip to Boston with Thomas Liu Shao.",
            },
          ],
        },
        {
          name: "Oklahoma",
          visits: [
            {
              start: "Mar 22, 2019",
              end: "Mar 24, 2019",
              kind: "trip",
              role: "Family Trip & Sports",
              cities: ["Tulsa"],
              note: "Family trip to Tulsa to watch the NCAA Tournament Round of 64.",
            },
          ],
        },
        {
          name: "Arkansas",
          visits: [
            {
              start: "May 7, 2021",
              end: "May 9, 2021",
              kind: "trip",
              role: "Family Milestone",
              cities: ["Fayetteville", "Bentonville"],
              note: "Returned to Northwest Arkansas to attend my sister's graduation ceremony at the University of Arkansas and visit Bentonville.",
            },
            {
              start: "May 11, 2018",
              end: "May 13, 2018",
              kind: "trip",
              role: "Family Milestone",
              cities: ["Fayetteville"],
              note: "Attended my brother's graduation ceremony at the University of Arkansas.",
            },
            {
              start: "Jul 29, 2016",
              end: "Jul 31, 2016",
              kind: "trip",
              role: "Family Visit",
              cities: ["Fayetteville"],
              note: "Visited my brother while he was studying at the University of Arkansas and spent time together.",
            },
          ],
        },
      ],
    },
    {
      isoNumeric: "156",
      name: "China",
      statusLabel: "Current Base · Lived & Studied",
      period: "Aug 2024, Sep 2025 – Present",
      summary:
        "Living and working in Shanghai as an AI & Software Engineer after intensive Mandarin studies in Beijing and Shanghai.",
      subdivisionsUrl:
        "https://cdn.jsdelivr.net/gh/longwosion/geojson-map-china@master/china.json",
      subdivisions: [
        {
          name: "广东省",
          displayName: "Guangdong",
          visits: [
            {
              start: "Nov 22, 2026",
              end: "Nov 22, 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Shenzhen"],
              note: "Visited Shenzhen and spent time with Li Kun (Mac Li), his wife, and his family.",
            },
            {
              start: "Nov 19, 2026",
              end: "Nov 22, 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Guangzhou"],
              note: "Traveled to Guangzhou to visit Canton Tower and catch up with Li Kun (Mac Li), his wife, and his family.",
            },
          ],
        },
        {
          name: "上海市",
          displayName: "Shanghai",
          visits: [
            {
              start: "Sep 2025",
              isCurrent: true,
              kind: "stay",
              role: "Home Base & Work",
              cities: ["Shanghai"],
              note: "Home base; two semesters of Chinese studies at Shanghai Jiao Tong University (Sep 2025 – Jun 2026), AI & Software Engineer at Global Business AI (GBizAI), and Move Crew run club.",
            },
          ],
        },

        {
          name: "湖北省",
          displayName: "Hubei",
          visits: [
            {
              start: "Oct 4, 2026",
              end: "Oct 4, 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Yichang"],
              note: "Visited the Three Gorges Dam spanning the Yangtze River in Yichang.",
            },
            {
              start: "Oct 1, 2026",
              end: "Oct 5, 2026",
              kind: "trip",
              role: "Family & Travel",
              cities: ["Wuhan"],
              note: "Visited my partner's family and explored Wuhan during the National Day holiday.",
            },
          ],
        },
        {
          name: "江苏省",
          displayName: "Jiangsu",
          visits: [
            {
              start: "Nov 15, 2025",
              end: "Nov 16, 2025",
              kind: "trip",
              role: "Travel",
              cities: ["Suzhou"],
              note: "Weekend trip to Suzhou.",
            },
          ],
        },

        {
          name: "香港特别行政区",
          displayName: "Hong Kong",
          visits: [
            {
              start: "Feb 19, 2026",
              end: "Feb 22, 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Hong Kong"],
              note: "Traveled to Hong Kong.",
            },
          ],
        },
        {
          name: "澳门特别行政区",
          displayName: "Macau",
          visits: [
            {
              start: "Feb 22, 2026",
              end: "Feb 22, 2026",
              kind: "trip",
              role: "Travel",
              cities: ["Macau"],
              note: "Day trip to Macau.",
            },
          ],
        },
        {
          name: "浙江省",
          displayName: "Zhejiang",
          visits: [
            {
              start: "Mar 14, 2026",
              end: "Mar 14, 2026",
              kind: "trip",
              role: "Sourcing & Trade",
              cities: ["Yiwu"],
              note: "Visited Yiwu International Trade City (District 2) for cross-border product sourcing and supplier research.",
            },
          ],
        },

        {
          name: "山西省",
          displayName: "Shanxi",
          visits: [
            {
              start: "Sep 1, 2024",
              end: "Sep 8, 2024",
              kind: "trip",
              role: "Travel",
              cities: ["Taiyuan"],
              note: "Traveled to Taiyuan with a friend and visited her family.",
            },
          ],
        },
        {
          name: "北京市",
          displayName: "Beijing",
          visits: [
            {
              start: "Aug 2024",
              end: "Aug 2024",
              kind: "stay",
              role: "Language Immersion",
              cities: ["Beijing"],
              note: "Completed a one-month intensive Chinese language program at Beijing Language and Culture University (BLCU).",
            },
          ],
        },
      ],
    },
  ],
};
