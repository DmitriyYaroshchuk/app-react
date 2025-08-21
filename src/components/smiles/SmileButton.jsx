function SmileButton(props) {
    const { smile, onClick } = props;
    return <button className="button-smile" onClick={onClick}>{smile.smile}</button>
}
export default SmileButton;