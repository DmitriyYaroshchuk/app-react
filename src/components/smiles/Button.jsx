import cx from 'classnames';
function Button(props) {
    const { text, type = "button", cssClass, onClick } = props;
    const customClass = cx('button', {
        [cssClass]: cssClass
    });
    return <button className={customClass} type={type} onClick={onClick}>{text}</button>
}
export default Button;