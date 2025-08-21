import {useEffect, useRef} from "react";
import {useDispatch, useSelector} from "react-redux";
import TimeBlock from "../components/time/TimeBlock.jsx";
import {startTimerThunk} from "../engine/config/thunksTime/thunks.js";
import './../assets/styles/time.css';

function Time() {
    const timeId = useRef(null);
    const dispatch = useDispatch();
    const hours = useSelector(state => state.time.hours);
    const minutes = useSelector(state => state.time.minutes);
    const seconds = useSelector(state => state.time.seconds);


    useEffect(() => {
        dispatch(startTimerThunk(timeId));
        return () => {
            clearInterval(timeId.current);
        }
    }, [dispatch]);
    return (
        <div className="timer">
            <TimeBlock cssClass="hours" text="Hours" time={hours}/>
            <TimeBlock cssClass="minutes" text="Minutes" time={minutes}/>
            <TimeBlock cssClass="seconds" text="Seconds" time={seconds}/>
        </div>
    )
}

export default Time;