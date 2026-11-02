import {useState} from "react";

function Counter()
{
    //declare the state to maintain the counter var
    // set the initial value to 0
    const[count, setCount] = useState(0);

    const MAX = 5;
    const MIN = 0;
    const RESET_VALUE = 2;

    // function to increase the counter value
    const increase = () => {
        if (count < MAX) {
            setCount(count + 1);
        }
    };
        // function to decrease the counter value
    const decrease = () => {
        if(count > MIN) {
            setCount(count - 1);
        }
    };

    const reset =() => {
        setCount (RESET_VALUE);
    };

    return(
        <div>
            <h1>Counter App</h1>
            {/*display the count value */}
            <h3> Count {count} </h3>
            {/* create a button with click event for increase */}
            <button onClick={increase} disabled={count==MAX}>Increase</button>
            <br/>
            {/* create a button with click event for decrease */}
            <button onClick={decrease}disabled={count==MIN} >Decrease</button>
            <br/>
            {/* create a button with click event for reset to 2 */}
            <button onClick={reset}>Reset</button>

            {/* limits reached messages */}
            {count == MAX && <p> max limit reached for counter</p>}
            {count == MIN && <p> min limit reached for counter</p>}
        </div>
    );

}


export default Counter;
