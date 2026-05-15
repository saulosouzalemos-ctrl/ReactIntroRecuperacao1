import { Link } from 'react-router-dom'
import './style.css'

function Header() {
    return(
        <div>
          <Link to="/">  
        <button> Home </button>
        </Link>
          <Link to="/operacao">  
        <button> Home </button>
        </Link>


        </div>
    )

}

export default Header