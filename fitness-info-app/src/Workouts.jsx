import WorkoutCard from "./components/WorkoutCard";
import WorkoutSummary from "./components/WorkoutSummary";
import CalorieCounter from "./components/CalorieCounter";

function Workouts() {
  const totalWorkouts = 4;

  return (
    <div className="container">
      <h2>Workout Tracking</h2>
      <WorkoutSummary total={totalWorkouts} />

      <h3>Your Workouts</h3>
      <div className="card-grid">
        <WorkoutCard name="Running" duration={30} calories={250} />
        <WorkoutCard name="Cycling" duration={45} calories={400} />
        <WorkoutCard name="Swimming" duration={60} calories={500} />
        <WorkoutCard name="Yoga" duration={40} calories={180} />
      </div>
      <h3 className="section-title">Calorie Counter</h3>
      <CalorieCounter />
    </div>
  );
}
export default Workouts;
