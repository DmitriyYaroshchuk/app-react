import {setTime} from "./../../core/timer/timerSlice.js";


export const updateTimeThunk = () => (dispatch, getState) => {

    let { milliseconds, seconds, minutes, hours } = getState().timer.timer;

    milliseconds += 10;
    if (milliseconds > 999) {
        milliseconds = 0;
        seconds += 1;
    }

    if (seconds > 59) {
        seconds = 0;
        minutes += 1;
    }

    if (minutes > 59) {
        minutes = 0;
        hours += 1;
    }
    dispatch(setTime({ milliseconds, seconds, minutes, hours }));
}