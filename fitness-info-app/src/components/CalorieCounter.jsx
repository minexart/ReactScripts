import { useState } from "react";

function CalorieCounter() {

    const [calories, setColories] = useState(0);

    const addCalories = () => {
        setColories(calories + 1);
    };

    return  (
        <div className="calorie-box">
            <p className="summary-label"> TODAY'S CALORIES</p>
            <h1>{calories}</h1>

            <button onClick={addCalories}>Add Calories</button>

        </div>
    );
}
export default CalorieCounter;