import React from "react";
import cx from 'classnames';

function TimerBlock(props) {
    const { text, time, cssClass } = props;
    const customClass = cx('time', {
        [cssClass]: cssClass,
    });

    const formateTime = (time, isMilliseconds = false) => {
        const newTime = isMilliseconds ? Math.floor(time) : time;
        return newTime < 10 ? `0${newTime}` : time
    }
    const formattedTime = cssClass === 'milliseconds' ?
        formateTime(time / 10, true) :
        formateTime(time);
    return (
        <div className="timer__block">
            <p className={customClass}>{formattedTime}</p>
            <h5 className="title">{text}</h5>
        </div>
    )
}
export default TimerBlock;