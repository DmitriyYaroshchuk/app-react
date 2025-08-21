import cx from 'classnames';
function Button(props) {
    const { cssClass, text, type = 'button', onClick } = props;
    const customClass = cx('btn', {
        [cssClass]: cssClass
    })
    return <button className={customClass} type={type} onClick={onClick}>{text}</button>
}
export default Button;