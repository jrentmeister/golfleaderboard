import LeaderboardTable from '../LeaderboardTable';

export default function LeaderboardTableExample() {
  const mockTeams = [
    {
      id: "1",
      name: "The Birdie Brigade",
      score: 64,
      playerNames: ["John Smith", "Jane Doe"],
      isUpdated: true,
    },
    {
      id: "2",
      name: "Eagle Eye Crew",
      score: 68,
      playerNames: ["Bob Johnson", "Alice Williams"],
    },
    {
      id: "3",
      name: "Par Seekers",
      score: 70,
      playerNames: ["Charlie Brown", "Lucy Van Pelt"],
    },
    {
      id: "4",
      name: "Fairway Finders",
      score: 72,
      playerNames: ["David Miller", "Emma Davis"],
    },
    {
      id: "5",
      name: "Bogey Busters",
      score: 75,
      playerNames: ["Frank Wilson", "Grace Martinez"],
    },
  ];

  return (
    <LeaderboardTable
      teams={mockTeams}
      par={72}
      tournamentName="Spring Classic Championship"
      courseName="Augusta National Golf Club"
      isLive={true}
    />
  );
}
