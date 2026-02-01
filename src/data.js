export const fixtures = {
  date: "Sunday, February 1, 2026",
  leagues: [
    {
      id: "superliga",
      name: "🇷🇴 Superliga",
      matches: [
        { home: "Farul Constanța", away: "Univ. Craiova", time: "17:15", status: "Upcoming", score: "0-0" },
        { home: "FCSB", away: "Csikszereda", time: "20:00", status: "Upcoming", score: "0-0" }
      ]
    },
    {
      id: "premier-league",
      name: "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Premier League",
      matches: [
        { home: "Brentford", away: "Aston Villa", time: "16:00", status: "Live", score: "1-1" },
        { home: "Chelsea", away: "West Ham", time: "16:00", status: "Live", score: "2-0" },
        { home: "Liverpool", away: "Bournemouth", time: "18:30", status: "Upcoming", score: "0-0" },
        { home: "Newcastle", away: "Sunderland", time: "18:30", status: "Upcoming", score: "0-0" }
      ]
    },
    {
      id: "bundesliga",
      name: "🇩🇪 Bundesliga",
      matches: [
        { home: "Stuttgart", away: "Freiburg", time: "16:30", status: "Live", score: "0-1" },
        { home: "Dortmund", away: "Heidenheim", time: "18:30", status: "Upcoming", score: "0-0" }
      ]
    },
    {
      id: "serie-a",
      name: "🇮🇹 Serie A",
      matches: [
        { home: "Torino", away: "Lecce", time: "13:30", status: "Finished", score: "2-1" },
        { home: "Como", away: "Atalanta", time: "16:00", status: "Live", score: "0-3" },
        { home: "Cremonese", away: "Inter", time: "19:00", status: "Upcoming", score: "0-0" },
        { home: "Parma", away: "Juventus", time: "21:45", status: "Upcoming", score: "0-0" }
      ]
    }
  ]
};
