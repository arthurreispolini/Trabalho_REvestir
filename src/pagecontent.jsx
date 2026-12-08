import "./pagecontent.css"
import Header from "./header"
import Footer from "./footer"
import Cardproduto from "./cardproduto";
import { Link } from "react-router-dom";
import { produtos } from "./produtos";

// Os destaques vêm direto do produtos.js (mesmo id, nome, preço e foto da página de produtos).
// Para trocar os destaques, é só mudar os ids desta lista.
const IDS_DESTAQUES = [1, 2, 3, 4]

// Cada card de categoria leva para a página de produtos já filtrada por ela.
// "classe" é quem define a imagem do card no pagecontent.css.
const CATEGORIAS_HOME = [
    { nome: "Masculino", classe: "card1" },
    { nome: "Feminino", classe: "card2" },
    { nome: "Calçados", classe: "card3" },
    { nome: "Acessórios", classe: "card4" },
]

function PageContent(){

const destaques = produtos.filter((produto) => IDS_DESTAQUES.includes(produto.id))

 return(

    <div className="pagecontent">
<Header/>
    <div className="divimageminicial">
        <h1>Somos a Única <br /> com estilo para você.</h1>
        <p>Roupas que combinam com sua essência.</p>
    </div>
<div className="categorias">
    <div className="linha"></div>
<p>Categorias</p>
<div className="linha"></div>

</div>

<div className="cards-categoria">

{CATEGORIAS_HOME.map((categoria) => (
    <Link
        key={categoria.nome}
        to={`/produtos?categoria=${encodeURIComponent(categoria.nome)}`}
        className={categoria.classe}
        aria-label={`Ver produtos: ${categoria.nome}`}
    ></Link>
))}

</div>

<div className="destaques">

 <div className="linha2"></div>
 <p>Destaques</p>
 <div className="linha2"></div>
</div>


      <div className="cards-destaques">

        {destaques.map((destaque) =>(
 <Cardproduto
     key={destaque.id}
    id={destaque.id}
    nome={destaque.nome}
    preco={destaque.preco}
    imagem={destaque.imagem}
    tamanhos={destaque.tamanhos}
 />
        ))}
</div>

<section className="home-doacao">
    <h2>Doe roupas, vista uma causa</h2>
    <p>Doe peças que você não usa mais e ganhe até 20% de desconto na REvestir.</p>
    <Link to="/doar" className="home-doacao-botao">Quero doar</Link>
</section>

       <Footer />

</div>   )}

export default PageContent
