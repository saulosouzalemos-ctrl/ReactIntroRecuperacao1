import { Link } from "react-router-dom";
import './style.css'


function Home() {
    return(
        <div>

        <h1> Bem vindo </h1>
        <h3> pagina de operaçao, locais do mundo </h3>
        <h2>Locais do mundo</h2>
        <link to="/Locaisdomundo"><button>Locais do mundo</button></link>



        </div>
    )
}
export default Home