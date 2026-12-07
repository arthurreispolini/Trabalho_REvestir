import { useState } from "react"
import { Link } from "react-router-dom"
import Header from "./header"
import Footer from "./footer"
import "./doacao.css"
import { useCarrinho } from "./CarrinhoContext"
import { NOME_ONG, FAIXAS_DESCONTO, percentualPorPecas, gerarCodigo } from "./doacaoRegras"

const TIPOS_PECA = ["Camisetas e camisas", "Calças e bermudas", "Agasalhos e moletons", "Calçados", "Acessórios", "Variadas"]

function Doacao() {
    const { ativarCupom } = useCarrinho()

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [tipo, setTipo] = useState(TIPOS_PECA[0])
    const [pecas, setPecas] = useState(1)
    const [entrega, setEntrega] = useState("ponto")
    const [erro, setErro] = useState("")
    const [resultado, setResultado] = useState(null)

    const quantidade = Number(pecas) || 0
    const percentualPrevisto = percentualPorPecas(quantidade)

    function handleSubmit(e) {
        e.preventDefault()

        if (nome.trim().length < 2) {
            setErro("Informe seu nome.")
            return
        }
        if (!email.includes("@") || !email.includes(".")) {
            setErro("Informe um e-mail válido.")
            return
        }
        if (quantidade < 1) {
            setErro("Informe pelo menos 1 peça.")
            return
        }

        const percentual = percentualPorPecas(quantidade)
        const cupom = { codigo: gerarCodigo(percentual), percentual, pecas: quantidade, doador: nome.trim() }

        ativarCupom(cupom)   // o desconto já fica ativo no carrinho
        setResultado(cupom)
        setErro("")
    }

    return (
        <div className="doacao-page">
            <Header />

            <section className="doacao-banner">
                <div className="doacao-banner-texto">
                    <h1>Doe roupas, vista uma causa</h1>
                    <p>Cada peça doada para {NOME_ONG} vira desconto na sua próxima compra.</p>
                </div>
            </section>

            <main className="doacao-principal">
                <section>
                    <h2 className="doacao-titulo">Como funciona</h2>
                    <div className="doacao-passos">
                        <article>
                            <span>1</span>
                            <h3>Separe as peças</h3>
                            <p>Roupas e acessórios em bom estado, limpos e prontos para uso.</p>
                        </article>
                        <article>
                            <span>2</span>
                            <h3>Registre sua doação</h3>
                            <p>Preencha o formulário abaixo e escolha como vai entregar.</p>
                        </article>
                        <article>
                            <span>3</span>
                            <h3>Ganhe seu desconto</h3>
                            <p>O cupom é gerado na hora e já fica aplicado no seu carrinho.</p>
                        </article>
                    </div>
                </section>

                <section>
                    <h2 className="doacao-titulo">Quanto você ganha</h2>
                    <div className="doacao-faixas">
                        {FAIXAS_DESCONTO.map((faixa) => (
                            <article key={faixa.percentual}>
                                <strong>{faixa.percentual}%</strong>
                                <span>de desconto</span>
                                <p>{faixa.rotulo}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="doacao-formulario">
                    {resultado ? (
                        <div className="doacao-sucesso">
                            <h2>Obrigado, {resultado.doador}!</h2>
                            <p>
                                Registramos a doação de {resultado.pecas} {resultado.pecas === 1 ? "peça" : "peças"}.
                                Seu cupom de <strong>{resultado.percentual}% de desconto</strong> já está ativo no carrinho:
                            </p>
                            <div className="doacao-cupom">{resultado.codigo}</div>
                            <div className="doacao-acoes">
                                <Link to="/produtos" className="doacao-botao">Ver produtos</Link>
                                <Link to="/carrinho" className="doacao-botao doacao-botao-claro">Ir para o carrinho</Link>
                            </div>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate>
                            <h2 className="doacao-titulo">Registrar doação</h2>

                            <label>
                                Nome
                                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" />
                            </label>

                            <label>
                                E-mail
                                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@email.com" />
                            </label>

                            <div className="doacao-duplo">
                                <label>
                                    Tipo de peça
                                    <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
                                        {TIPOS_PECA.map((t) => <option key={t} value={t}>{t}</option>)}
                                    </select>
                                </label>

                                <label>
                                    Quantidade de peças
                                    <input type="number" min="1" max="99" value={pecas} onChange={(e) => setPecas(e.target.value)} />
                                </label>
                            </div>

                            <label>
                                Como vai entregar?
                                <select value={entrega} onChange={(e) => setEntrega(e.target.value)}>
                                    <option value="ponto">Levo até um ponto de coleta</option>
                                    <option value="retirada">Quero que retirem na minha casa</option>
                                </select>
                            </label>

                            <p className="doacao-previa">
                                {percentualPrevisto > 0
                                    ? `Com ${quantidade} ${quantidade === 1 ? "peça" : "peças"} você ganha ${percentualPrevisto}% de desconto.`
                                    : "Informe a quantidade de peças para ver o seu desconto."}
                            </p>

                            {erro && <p className="doacao-erro">{erro}</p>}

                            <button type="submit" className="doacao-botao">Registrar doação e gerar cupom</button>
                        </form>
                    )}
                </section>

                <p className="doacao-aviso">
                    Projeto acadêmico: a campanha, a ONG e o cupom são uma simulação. Em uma loja real, o desconto só seria liberado depois que a ONG confirmasse o recebimento das peças.
                </p>
            </main>

            <Footer />
        </div>
    )
}

export default Doacao
