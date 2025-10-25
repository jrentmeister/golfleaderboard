import TeamRow from '../TeamRow';

export default function TeamRowExample() {
  return (
    <div className="max-w-3xl">
      <TeamRow
        position={1}
        teamName="The Birdie Brigade"
        score={64}
        par={72}
        playerNames={["John Smith", "Jane Doe"]}
        isUpdated={true}
      />
      <TeamRow
        position={2}
        teamName="Eagle Eye Crew"
        score={68}
        par={72}
        playerNames={["Bob Johnson", "Alice Williams"]}
      />
      <TeamRow
        position={5}
        teamName="Par Seekers"
        score={72}
        par={72}
        playerNames={["Charlie Brown", "Lucy Van Pelt"]}
      />
    </div>
  );
}
