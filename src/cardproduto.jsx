import "./cardproduto.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCarrinho } from "./CarrinhoContext";
import { useFavoritos } from "./FavoritosContext";

function Cardproduto({ id, nome, preco, imagem }) {

  const [adicionado, setAdicionado] = useState(false);
  const { adicionar } = useCarrinho();
  const { alternar, ehFavorito } = useFavoritos();
  const navigate = useNavigate();

  const favorito = ehFavorito(id);

  function adicionarAoCarrinho() {
    adicionar({ id, nome, preco, imagem });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1500);
  }

  function handleComprar() {
    adicionarAoCarrinho();
    navigate("/carrinho#pagamento");
  }

  return (

    <div className="card-destaque">

      <div className="card-destaque-div1" style={{ "--img": `url("${imagem}")` }}>
        <img src={imagem} alt={nome}/>
        <p onClick={() => alternar({ id, nome, preco, imagem })}>
          {favorito ? <FaHeart className="coracao" /> : <FaRegHeart />}
        </p>
      </div>

      <div className="card-destaque-div2">
        <p className="nome-card-produto">{nome}</p>
        <p className="preco-card-produto">R$ {preco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>
        <div className="card-acoes">
          <button type="button" className="botao-adicionar" onClick={adicionarAoCarrinho}>
            {adicionado ? "Adicionado ✓" : "Adicionar ao carrinho"}
          </button>
          <button type="button" className="botao-comprar" onClick={handleComprar}>
            Comprar
          </button>
        </div>
      </div>

    </div>
  );
}

export default Cardproduto
