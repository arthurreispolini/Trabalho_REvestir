import "./pagecontent.css"
import Header from "./header"
import Footer from "./footer"
import CardsProduto from "./produtos_page"
import Cardproduto from "./cardproduto";
import { useState } from "react";
import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import modeloinicial from './assets/pagecontent/fotoinicial.png'
import masculino from './assets/categorias/categoria-masculino.png'
import feminino from './assets/categorias/categoria-feminina.png'
import acessorios from './assets/categorias/acessorios.png'
import calcados from './assets/categorias/calcados.png'
import destaque1 from "./assets/destaques/destaque1.jpg"
import destaque2 from "./assets/destaques/destaque2.png"
import destaque3 from "./assets/destaques/destaque3.png"
import destaque4 from "./assets/destaques/destaque4.png"
import camisa1 from "./assets/pagecontent/camisa_marrom_estampa.png"
import footer from "./assets/pagecontent/footer.png"
import gmail from "./assets/pagecontent/gmail.svg"
import location from "./assets/pagecontent/location.svg"
import zap from "./assets/pagecontent/zap.svg"
import tiktok from "./assets/pagecontent/icons8-tiktok.svg"


function PageContent(){

const destaques = [
    {
        id:1,
        nome: "Camisa oversized branca",
        preco: 159.99,
        imagem: destaque1
    },
      {
        id:2,
        nome: "Camisa oversized cinza escura",
        preco: 159.99,
        imagem: destaque2
    },
      {
        id:3,
        nome: "Camisa oversized marrom escura",
        preco: 159.99,
        imagem: destaque3
    },
      {
        id:4,
        nome: "Camisa oversized beje",
        preco: 159.99,
        imagem: destaque4
    },
      {
         id:23,
        nome: "Camisa oversized beje",
        preco: 159.99,
        imagem: camisa1
    }
]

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

<div className="card1"></div>
<div className="card2"></div>
<div className="card3"></div>
<div className="card4"></div>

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

       <Footer />

</div>   )}

export default PageContent