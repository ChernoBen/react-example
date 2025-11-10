import type { ButtonProps } from '../../models/intercaces/ButtonProps/ButtonProps';
import './Button.css';

const Button = ({ title, priority, action, type, disable }: ButtonProps) => {
    return (
        <button
            onClick={action}
            type={type ? type : 'button'}
            disabled={disable ? disable : false}
            className={`btn ${priority === 'input' ? 'greenBg' : 'redBg'}`}
        >
            {title}
        </button>
    )
}

export default Button;