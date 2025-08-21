import {resetTime} from "../../core/time/timeSlice.js";
import {setTime} from "../../core/time/timeSlice.js";
export const startTimerThunk = (timerId) => (dispatch) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0);
    tomorrow.setMinutes(0);
    tomorrow.setSeconds(0);

    const updateTime = () => {
        const currentTime = new Date();
        const timeDiffer = tomorrow - currentTime;

        if (timeDiffer <= 0) {
            clearInterval(timerId.current);
            dispatch(resetTime());
            startTimerThunk();
            return;
        }

        const hours = Math.floor((timeDiffer % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiffer % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiffer % (1000 * 60)) / 1000);

        dispatch(setTime({ hours, minutes , seconds }));
    }

    updateTime();
    timerId.current = setInterval(updateTime, 1000);

}