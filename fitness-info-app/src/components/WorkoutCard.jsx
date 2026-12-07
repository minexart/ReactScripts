function WorkoutCard(props) {
  return (
    <div className="workout-card">
      <h3>{props.name}</h3>
      <div className="workout-details">
        <div>
          <p className="label">DURATION</p>
          <p className="value">{props.duration} mins</p>
        </div>
        <div>
          <p className="label">CALORIES</p>
          <p className="value">{props.calories} cal</p>
        </div>
      </div>
    </div>
  );
}

export default WorkoutCard;
