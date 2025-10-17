function ListRender() {
  const sports = ["Cricket", "Football", "Basketball", "Hockey"];
  return (
    <div>
      <h3>List Rendering Example</h3>
      <ul className="list-group">
        {sports.map((sport, index) => (
          <li key={index} className="list-group-item">{sport}</li>
        ))}
      </ul>
    </div>
  );
}
export default ListRender;
