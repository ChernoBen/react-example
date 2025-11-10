import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSackDollar } from '@fortawesome/free-solid-svg-icons';

import './Header.css'

const Header = () => {
    return (
        <header className='header_container'>
            <FontAwesomeIcon icon={faSackDollar} color='#7af1a7' size='2x'/>
            <h2 className='header_container_h2'>My finances</h2>
        </header>
    )
}

export default Header;