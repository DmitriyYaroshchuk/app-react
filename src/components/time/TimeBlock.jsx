import cx from 'classnames';
function TimeBlock(props) {
    const { text, time, cssClass } = props;
    const customClass = cx('time', {
        [cssClass] : cssClass
    });
    return (
        <div className="timer__block">
            <p className={customClass}>{time < 10 ? `0${time}` : time}</p>
            <h5 className="title">{text}</h5>
        </div>
    )
}
export default TimeBlock;