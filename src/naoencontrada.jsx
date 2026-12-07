import { Link } from "react-router-dom"
import Header from "./header"
import Footer from "./footer"
import "./naoencontrada.css"

function NaoEncontrada() {
    return (
        <div className="nf-page">
            <Header />

            <main className="nf-main">
                <h1>Página em construção</h1>
                <p>Esta página ainda não existe, mas a coleção está esperando por você.</p>
                <Link to="/produtos" className="nf-botao">Ver produtos</Link>
            </main>

            <Footer />
        </div>
    )
}

export default NaoEncontrada
