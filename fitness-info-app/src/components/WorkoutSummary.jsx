
function WorkoutSummary(props) {
        return(

            <div className="summary-box">
                <p className="summary-label">TOTAL WORKOUTS</p>
                <h1>{props.total}</h1>

            </div>

        );
}
export default WorkoutSummary;