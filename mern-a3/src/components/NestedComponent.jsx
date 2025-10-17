function Player({ name, sport }) {
  return (
    <div className="card p-2 mb-2">
      <h5>{name}</h5>
      <p>Plays: {sport}</p>
    </div>
  );
}

function NestedComponent() {
  const players = [
    { name: "Virat Kohli", sport: "Cricket" },
    { name: "Messi", sport: "Football" },
  ];

  return (
    <div>
      <h3>Nested Component Example</h3>
      {players.map((p, index) => (
        <Player key={index} name={p.name} sport={p.sport} />
      ))}
    </div>
  );
}
export default NestedComponent;
