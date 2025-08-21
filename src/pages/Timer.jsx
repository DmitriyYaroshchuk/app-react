import {useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import TimerBlock from './../components/timer/TimerBlock.jsx';
import Button from './../components/timer/Button.jsx';
import {updateTimeThunk} from "../engine/config/thunkTimer/thunks.js";
import {saveResult, resetTime} from "../engine/core/timer/timerSlice.js";
import './../assets/styles/timer.css';

function Timer() {
    const timerId = useRef(null);
    const [statusTimer, setStatusTimer] = useState(false);
    const dispatch = useDispatch();
    const { milliseconds, seconds, minutes, hours } = useSelector((state) => state.timer.timer);
    const timeResults = useSelector(state => state.timer.result);
    const startTimer = () => {
        if (statusTimer) return;
        timerId.current = setInterval(() => {
            dispatch(updateTimeThunk());
        }, 10);
        setStatusTimer(true);
    };

    const pauseTimer = () => {
        if (statusTimer) {
            clearInterval(timerId.current);
            timerId.current = null;
            setStatusTimer(false);
        } else {
            startTimer();
        }
    }

    const stopTimer = () => {
        clearInterval(timerId.current);
        setStatusTimer(false);
        timerId.current = null;
        dispatch(saveResult());
        dispatch(resetTime());
    }

    const restartTimer = () => {
        dispatch(saveResult())
        dispatch(resetTime());
    }

    useEffect(() => {
        return () => clearInterval(timerId.current);
    }, []);

    return (
        <>
            <div className="timer">
                <TimerBlock text="Hours" cssClass="hours" time={hours}/>
                <TimerBlock text="Minutes" cssClass="minutes" time={minutes}/>
                <TimerBlock text="Seconds" cssClass="seconds" time={seconds}/>
                <TimerBlock text="Milliseconds" cssClass="milliseconds" time={milliseconds}/>
            </div>
            <div className="buttons">
                <Button text="Start" cssClass="start" onClick={startTimer}/>
                <Button text={statusTimer ? 'Pause' : 'Continue'} cssClass="pause" onClick={pauseTimer}/>
                <Button text="Stop" cssClass="stop" onClick={stopTimer}/>
                <Button text="Restart" cssClass="new" onClick={restartTimer}/>

            </div>
            <div className="results-block">
                {timeResults.length > 0 && (
                    <>
                        <h4>Results:</h4>
                        {timeResults.map((result, index) => {
                            const {hours, minutes, seconds, milliseconds} = result;

                            return (
                                <div key={index}>
                                    {String(hours).padStart(2, '0')}:
                                    {String(minutes).padStart(2, '0')}:
                                    {String(seconds).padStart(2, '0')}.
                                    {String(Math.floor(milliseconds / 10)).padStart(2, '0')}
                                </div>
                            );
                        })}
                    </>
                )}
            </div>

        </>
    )
}


export default Timer;