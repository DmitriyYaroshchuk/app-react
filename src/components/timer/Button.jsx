import React from "react";
import cx from "classnames";

class Button extends React.Component {
    render() {
        const { text, cssClass, onClick } = this.props;
        const customClass = cx('button', {
            [cssClass]: cssClass,
        })
        return (
            <button className={customClass} onClick={onClick}>{text}</button>
        )
    }
}
export default Button;