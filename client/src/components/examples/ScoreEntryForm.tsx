import ScoreEntryForm from '../ScoreEntryForm';

export default function ScoreEntryFormExample() {
  const mockTeams = [
    { id: "1", name: "The Birdie Brigade", currentScore: 64 },
    { id: "2", name: "Eagle Eye Crew", currentScore: 68 },
    { id: "3", name: "Par Seekers", currentScore: 72 },
    { id: "4", name: "Fairway Finders", currentScore: 74 },
  ];

  return (
    <ScoreEntryForm
      teams={mockTeams}
      par={72}
      onSubmit={(teamId, score) => {
        console.log(`Team ${teamId} updated to score ${score}`);
      }}
    />
  );
}
