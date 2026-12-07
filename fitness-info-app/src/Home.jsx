import { Link } from "react-router-dom";
function Home() {
    return(
        <div className="hero">
            <h1>Welcome to Fitness Info App</h1>
            <p>Track your workouts, monitor your progress, and achieve your fitness goals!</p>
            <Link to="/workouts" className="start-btn">Start Tracking - </Link>

        </div>

    );
}
export default Home;