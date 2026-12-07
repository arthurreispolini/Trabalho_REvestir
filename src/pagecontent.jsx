import "./pagecontent.css"
import Header from "./header"
import Footer from "./footer"
import Cardproduto from "./cardproduto";
import { Link } from "react-router-dom";
import { produtos } from "./produtos";

// Os destaques vêm direto do produtos.js (mesmo id, nome, preço e foto da página de produtos).
// Para trocar os destaques, é só mudar os ids desta lista.
const IDS_DESTAQUES = [1, 2, 3, 4]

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

<Link to="/produtos?categoria=Masculino" className="card1" aria-label="Masculino"></Link>
<Link to="/produtos?categoria=Feminino" className="card2" aria-label="Feminino"></Link>
<Link to="/produtos?categoria=Cal%C3%A7ados" className="card3" aria-label="Calçados"></Link>
<Link to="/produtos?categoria=Acess%C3%B3rios" className="card4" aria-label="Acessórios"></Link>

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
