import { useEffect, useRef, useState } from "react";
import "./header.css"
import "./App.css";
import { FaShoppingCart } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { FiSearch } from "react-icons/fi";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCarrinho } from "./CarrinhoContext";
import { useFavoritos } from "./FavoritosContext";
import logo from "./assets/logo_revestir_divisor.png";


function Header() {
  const [input, setInput] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const inputRef = useRef(null);
  const { totalItens } = useCarrinho();
  const { totalFavoritos } = useFavoritos();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchTerm(params.get("search") ?? "");
  }, [location.search]);

  function alternarPesquisa() {
    setInput((atual) => !atual);
    inputRef.current?.focus();
  }

  function realizarBusca() {
    const termo = searchTerm.trim();

    if (!termo) {
      navigate("/produtos");
      return;
    }

    navigate(`/produtos?search=${encodeURIComponent(termo)}`);
  }

  function handleSearchIconClick() {
    if (!input) {
      alternarPesquisa();
      return;
    }

    realizarBusca();
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      realizarBusca();
    }
  }

  return (
    <>
    <div className="header">
      <div className="titlediv">
      <Link to="/" className="logo-link">
        <img src={logo} alt="REvestir" className="logo-header" />
      </Link>
     <div className={`pesquisa ${input ? "aberta" : ""}`}>
  <FiSearch
    onClick={handleSearchIconClick}
    className="lupa"
  />
  <input
    ref={inputRef}
    type="text"
    placeholder="Pesquisar"
    className="input_lupa"
    value={searchTerm}
    onChange={(event) => setSearchTerm(event.target.value)}
    onKeyDown={handleKeyDown}
  />
</div>
      </div>
      <div className="divpheader">
        <Link to= "/">
      <p>Início</p>
        </Link>
        <Link to= "/produtos">
      <p>Masculino</p>
        </Link>
        <Link to= "/produtos">
      <p>Feminino</p>
        </Link>
        <Link to= "/doar">
      <p>Doe e ganhe</p>
        </Link>
      </div>
      <div className="iconescadastrocart">
<Link to="/login" aria-label="Minha conta">
<FaUser  className="iconecadastro"/>
</Link>
<Link to="/favoritos" className="carrinho-link" aria-label="Favoritos">
<FaHeart className="carrinho" />
{totalFavoritos > 0 && <span className="carrinho-badge">{totalFavoritos}</span>}
</Link>
<Link to= "/carrinho" className="carrinho-link" aria-label="Carrinho">
<FaShoppingCart  className="carrinho" />
{totalItens > 0 && <span className="carrinho-badge">{totalItens}</span>}
</Link>
      </div>
    </div>
    <div className="header-espaco" />
    </>
  );
}
export default Header;
