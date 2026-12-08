import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Header from "./header";
import Footer from "./footer";
import Cardproduto from "./cardproduto";
import "./produto_page.css";
import { produtos } from "./produtos";   // a lista de produtos agora mora no produtos.js

const CATEGORIAS = ["Masculino", "Feminino", "Acessórios", "Calçados"];
const TAMANHOS = ["P", "M", "G", "GG", "38", "39", "40", "41", "42", "43", "Único"];
const FAIXAS_PRECO = [
  { valor: "ate100", rotulo: "até R$ 100" },
  { valor: "100-200", rotulo: "R$ 100 - R$ 200" },
  { valor: "200-300", rotulo: "R$ 200 - R$ 300" },
  { valor: "acima300", rotulo: "Acima de R$ 300" },
];

function precoDentroDaFaixa(preco, faixa) {
  switch (faixa) {
    case "ate100":
      return preco <= 100;
    case "100-200":
      return preco > 100 && preco <= 200;
    case "200-300":
      return preco > 200 && preco <= 300;
    case "acima300":
      return preco > 300;
    default:
      return true;
  }
}

function alternarFiltro(valor, setLista) {
  setLista((atual) =>
    atual.includes(valor)
      ? atual.filter((item) => item !== valor)
      : [...atual, valor]
  );
}

function GrupoFiltro({ titulo, opcoes, selecionados, setSelecionados }) {
  return (
    <>
      <p>{titulo}</p>
      {opcoes.map((opcao) => {
        const valor = typeof opcao === "string" ? opcao : opcao.valor;
        const rotulo = typeof opcao === "string" ? opcao : opcao.rotulo;
        return (
          <div key={valor}>
            <label>
              <input
                type="checkbox"
                checked={selecionados.includes(valor)}
                onChange={() => alternarFiltro(valor, setSelecionados)}
              />
              <span>{rotulo}</span>
            </label>
            <br />
          </div>
        );
      })}
      <hr />
    </>
  );
}

function CardsProdutos() {
  const location = useLocation();

  // categoria vinda da URL, por exemplo /produtos?categoria=Calçados (links da home, do header e do rodapé)
  const categoriaUrl = new URLSearchParams(location.search).get("categoria");
  const categoriaValida = CATEGORIAS.includes(categoriaUrl) ? categoriaUrl : null;

  const [categoriasSelecionadas, setCategoriasSelecionadas] = useState(categoriaValida ? [categoriaValida] : []);
  const [tamanhosSelecionados, setTamanhosSelecionados] = useState([]);
  const [precosSelecionados, setPrecosSelecionados] = useState([]);
  const [ordem, setOrdem] = useState("populares");
  // quando a categoria da URL muda, o filtro acompanha (inclusive ao voltar para /produtos sem categoria)
  useEffect(() => {
    setCategoriasSelecionadas(categoriaValida ? [categoriaValida] : []);
  }, [categoriaValida]);

  // termo digitado na pesquisa do header (/produtos?search=...)
  const termoBusca = new URLSearchParams(location.search).get("search")?.trim().toLowerCase() ?? "";

  const produtosFiltrados = produtos
    .filter((produto) => {
      const categoriaOk =
        categoriasSelecionadas.length === 0 ||
        categoriasSelecionadas.includes(produto.categoria);

      const tamanhoOk =
        tamanhosSelecionados.length === 0 ||
        produto.tamanhos.some((t) => tamanhosSelecionados.includes(t));

      const precoOk =
        precosSelecionados.length === 0 ||
        precosSelecionados.some((faixa) => precoDentroDaFaixa(produto.preco, faixa));

      const buscaOk =
        !termoBusca ||
        produto.nome.toLowerCase().includes(termoBusca) ||
        produto.categoria.toLowerCase().includes(termoBusca);

      return categoriaOk && tamanhoOk && precoOk && buscaOk;
    })
    .sort((a, b) => {
      if (ordem === "menor-preco") return a.preco - b.preco;
      if (ordem === "maior-preco") return b.preco - a.preco;
      if (ordem === "recentes") return b.id - a.id;
      return 0; // populares: mantém a ordem da lista
    });

  return (
    <div className="pagina-produtos">

      <Header />

      <main>

        <div className="hero_produtos">
          <h1>Nossos Produtos</h1>
          <p>Qualidade, estilo e autenticidade em <br /> cada detalhe</p>
        </div>

        <main className="pai_filtros_produtos_parte">

          <div className="filtros">
            <div className="fundo_filtros">
              <GrupoFiltro
                titulo="Categorias"
                opcoes={CATEGORIAS}
                selecionados={categoriasSelecionadas}
                setSelecionados={setCategoriasSelecionadas}
              />
              <GrupoFiltro
                titulo="Tamanho"
                opcoes={TAMANHOS}
                selecionados={tamanhosSelecionados}
                setSelecionados={setTamanhosSelecionados}
              />
              <GrupoFiltro
                titulo="Preço"
                opcoes={FAIXAS_PRECO}
                selecionados={precosSelecionados}
                setSelecionados={setPrecosSelecionados}
              />
            </div>
          </div>

          <div className="propdutos_parte">

            <div className="container-ordenar">
              <select
                className="select-ordenar"
                value={ordem}
                onChange={(e) => setOrdem(e.target.value)}
              >
                <option value="populares">Ordenar por: Mais populares</option>
                <option value="menor-preco">Ordenar por: Menor preço</option>
                <option value="maior-preco">Ordenar por: Maior preço</option>
                <option value="recentes">Ordenar por: Mais recentes</option>
              </select>
            </div>

            <section className="produtos-grid">

              {produtosFiltrados.length > 0 ? (
                produtosFiltrados.map((produto) => (
                  <Cardproduto
                    key={produto.id}
                    id={produto.id}
                    nome={produto.nome}
                    preco={produto.preco}
                    imagem={produto.imagem}
                    tamanhos={produto.tamanhos}
                  />
                ))
              ) : (
                <p>
                  {termoBusca
                    ? `Nenhum produto encontrado para "${termoBusca}".`
                    : "Nenhum produto encontrado para os filtros selecionados."}
                </p>
              )}

            </section>
          </div>
        </main>

      </main>

      <Footer />

    </div>
  );
}

export default CardsProdutos;
