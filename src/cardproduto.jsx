import "./cardproduto.css"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useCarrinho } from "./CarrinhoContext";
import { useFavoritos } from "./FavoritosContext";

function Cardproduto({ id, nome, preco, imagem, tamanhos = [] }) {

  const [adicionado, setAdicionado] = useState(false);
  // se o produto só tem um tamanho (ex.: "Único"), ele já vem escolhido
  const [tamanho, setTamanho] = useState(tamanhos.length === 1 ? tamanhos[0] : "");
  const [erroTamanho, setErroTamanho] = useState(false);
  const { adicionar } = useCarrinho();
  const { alternar, ehFavorito } = useFavoritos();
  const navigate = useNavigate();

  const favorito = ehFavorito(id);

  function escolherTamanho(valor) {
    setTamanho(valor);
    setErroTamanho(false);
  }

  // devolve true se o produto foi para o carrinho
  function adicionarAoCarrinho() {
    if (tamanhos.length > 0 && !tamanho) {
      setErroTamanho(true);
      return false;
    }
    adicionar({ id, nome, preco, imagem, tamanho: tamanho || undefined });
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1500);
    return true;
  }

  function handleComprar() {
    if (adicionarAoCarrinho()) {
      navigate("/carrinho#pagamento");
    }
  }

  return (

    <div className="card-destaque">

      <div className="card-destaque-div1">
        <img src={imagem} alt={nome}/>
        <p onClick={() => alternar({ id, nome, preco, imagem })}>
          {favorito ? <FaHeart className="coracao" /> : <FaRegHeart />}
        </p>
      </div>

      <div className="card-destaque-div2">
        <p className="nome-card-produto">{nome}</p>
        <p className="preco-card-produto">R$ {preco.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</p>

        {tamanhos.length > 0 && (
          <div className="tamanhos-card">
            <p className="tamanho-rotulo">Tamanho</p>
            <div className="tamanho-lista">
              {tamanhos.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`tamanho-opcao ${tamanho === t ? "ativo" : ""}`}
                  onClick={() => escolherTamanho(t)}
                  aria-pressed={tamanho === t}
                >
                  {t}
                </button>
              ))}
            </div>
            {erroTamanho && <p className="tamanho-erro">Escolha um tamanho</p>}
          </div>
        )}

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
