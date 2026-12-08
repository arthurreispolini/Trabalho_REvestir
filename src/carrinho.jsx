import "./carrinho.css"
import { Link, useLocation } from "react-router-dom"
import Header from "./header"
import Footer from "./footer"
import { useCarrinho } from "./CarrinhoContext"
import { useEffect, useState } from "react"

const moeda = (valor) =>
    valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })

const Icone = ({ children, className }) => (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        {children}
    </svg>
)

function Carrinho() {
    const { itens, totalItens, subtotal, valorDesconto, total, cupom, alterarQuantidade, remover, removerCupom } = useCarrinho()
    const location = useLocation()
    const [freteCalculado, setFreteCalculado] = useState(false)
    const [pago, setPago] = useState(false)

    useEffect(() => {
        if (!location.hash) return

        const destino = document.getElementById(location.hash.replace("#", ""))
        if (destino) {
            destino.scrollIntoView({ behavior: "smooth", block: "start" })
        }
    }, [location.hash])

    return (
        <div className="carrinho-page">
            <Header />

            {/* Banner */}
            <section className="banner">
                <div className="banner-texto">
                    <h1>Seu carrinho</h1>
                    <p>Revise seus itens antes de finalizar a compra.</p>
                </div>
            </section>

            {/* Conteúdo */}
            <main className="principal">
                <section className="itens">
                    <h2>Itens do carrinho ({totalItens})</h2>

                    <div className="itens-lista">
                        {itens.length === 0 && (
                            <p className="itens-vazio">Seu carrinho está vazio.</p>
                        )}

                        {itens.map((item) => (
                            <article className="item" key={item.chave}>
                                <img className="item-img" src={item.imagem} alt={item.nome} />

                                <div className="item-info">
                                    <h3>{item.nome}</h3>
                                    {item.tamanho && <p>Tamanho: {item.tamanho}</p>}
                                    {item.cor && <p>Cor: {item.cor}</p>}
                                    <strong>{moeda(item.preco)}</strong>
                                </div>

                                <div className="item-qtd">
                                    <button type="button" onClick={() => alterarQuantidade(item.chave, -1)} aria-label="Diminuir">
                                        <Icone><path d="M6 12h12" /></Icone>
                                    </button>
                                    <span>{item.quantidade}</span>
                                    <button type="button" onClick={() => alterarQuantidade(item.chave, 1)} aria-label="Aumentar">
                                        <Icone><path d="M6 12h12M12 6v12" /></Icone>
                                    </button>
                                </div>

                                <span className="item-total">{moeda(item.preco * item.quantidade)}</span>

                                <button type="button" className="item-remover" onClick={() => remover(item.chave)} aria-label="Remover item">
                                    <Icone>
                                        <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                                    </Icone>
                                </button>
                            </article>
                        ))}
                    </div>

                    <Link to="/" className="continuar">
                        <Icone><path d="M20 12H4M10 6l-6 6 6 6" /></Icone>
                        Continuar comprando
                    </Link>
                </section>

                <aside className="resumo">
                    <h2>Resumo do pedido</h2>

                    <div className="resumo-linha">
                        <span>Subtotal ({totalItens} {totalItens === 1 ? "item" : "itens"})</span>
                        <span>{moeda(subtotal)}</span>
                    </div>
                    <div className="resumo-linha">
                        <span>Frete</span>
                        {freteCalculado
                            ? <span>Grátis</span>
                            : <button type="button" className="link-botao" onClick={() => setFreteCalculado(true)}>Calcular</button>}
                    </div>

                    {cupom ? (
                        <div className="resumo-linha resumo-desconto">
                            <span>
                                Desconto da doação ({cupom.percentual}%)
                                <button type="button" className="link-botao" onClick={removerCupom}>remover</button>
                            </span>
                            <span>− {moeda(valorDesconto)}</span>
                        </div>
                    ) : (
                        <Link to="/doar" className="resumo-doar">Doou roupas? Ganhe até 20% de desconto →</Link>
                    )}

                    <div className="resumo-total">
                        <span>Total</span>
                        <span>{moeda(total)}</span>
                    </div>

                    <button type="button" className="resumo-botao" disabled={itens.length === 0} onClick={() => window.location.hash = "pagamento"}>
                        <p>Finalizar compra</p>
                        <Icone><path d="M4 12h16M14 6l6 6-6 6" /></Icone>
                    </button>

                    <section id="pagamento" className="pagamento">
                        <h3>Pagamento (simulação)</h3>
                        <p className="pagamento-aviso">Ambiente de demonstração: não digite dados reais de cartão.</p>

                        <label>
                            Nome no cartão
                            <input type="text" placeholder="Seu nome" />
                        </label>

                        <label>
                            Número do cartão
                            <input type="text" placeholder="1234 5678 9012 3456" />
                        </label>

                        <div className="pagamento-duplo">
                            <label>
                                Validade
                                <input type="text" placeholder="MM/AA" />
                            </label>
                            <label>
                                CVV
                                <input type="text" placeholder="123" />
                            </label>
                        </div>

                        <button type="button" className="pagamento-botao" onClick={() => setPago(true)}>
                            Pagar agora
                        </button>
                        {pago && <p className="pagamento-ok">Pedido realizado com sucesso (simulação) ✓</p>}
                    </section>

                    <div className="resumo-seguro">
                        <Icone>
                            <path d="M12 3l8 3v6c0 4.5-3.2 7.8-8 9-4.8-1.2-8-4.5-8-9V6z" />
                            <path d="M8.5 12l2.5 2.5 4.5-5" />
                        </Icone>
                        <div>
                            <strong>Compra segura</strong>
                            <p>Seus dados estão protegidos.</p>
                        </div>
                    </div>
                </aside>
            </main>

            <Footer />
        </div>
    )
}

export default Carrinho
