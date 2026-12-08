import { createContext, useContext, useEffect, useState } from "react"

const CarrinhoContext = createContext(null)
const CHAVE_STORAGE = "revestir_carrinho"
const CHAVE_CUPOM = "revestir_cupom"

function lerCarrinhoSalvo() {
    try {
        const salvo = localStorage.getItem(CHAVE_STORAGE)
        const itens = salvo ? JSON.parse(salvo) : []
        // carrinhos salvos antes dos tamanhos não tinham "chave": cria uma
        return itens.map((i) => ({ ...i, chave: i.chave ?? `${i.id}|${i.tamanho ?? ""}` }))
    } catch {
        return []
    }
}

function lerCupomSalvo() {
    try {
        const salvo = localStorage.getItem(CHAVE_CUPOM)
        return salvo ? JSON.parse(salvo) : null
    } catch {
        return null
    }
}

export function CarrinhoProvider({ children }) {
    const [itens, setItens] = useState(lerCarrinhoSalvo)
    const [cupom, setCupom] = useState(lerCupomSalvo)   // cupom de desconto gerado por uma doação

    // Mantém o carrinho salvo mesmo ao recarregar a página
    useEffect(() => {
        try {
            localStorage.setItem(CHAVE_STORAGE, JSON.stringify(itens))
        } catch {
            /* storage indisponível: o carrinho continua funcionando em memória */
        }
    }, [itens])

    // Guarda o cupom no navegador, junto com o carrinho
    useEffect(() => {
        try {
            if (cupom) localStorage.setItem(CHAVE_CUPOM, JSON.stringify(cupom))
            else localStorage.removeItem(CHAVE_CUPOM)
        } catch {
            /* sem storage: o cupom continua valendo em memória */
        }
    }, [cupom])

    function ativarCupom(novoCupom) {
        setCupom(novoCupom)
    }

    function removerCupom() {
        setCupom(null)
    }

    // O mesmo produto em tamanhos diferentes vira linhas diferentes no carrinho.
    function adicionar(produto) {
        const chave = `${produto.id}|${produto.tamanho ?? ""}`
        setItens((atual) => {
            const existe = atual.some((i) => i.chave === chave)
            if (existe) {
                return atual.map((i) =>
                    i.chave === chave ? { ...i, quantidade: i.quantidade + 1 } : i
                )
            }
            return [...atual, { ...produto, chave, quantidade: 1 }]
        })
    }

    function alterarQuantidade(chave, delta) {
        setItens((atual) =>
            atual.map((i) =>
                i.chave === chave ? { ...i, quantidade: Math.max(1, i.quantidade + delta) } : i
            )
        )
    }

    function remover(chave) {
        setItens((atual) => atual.filter((i) => i.chave !== chave))
    }

    const totalItens = itens.reduce((soma, i) => soma + i.quantidade, 0)
    const subtotal = itens.reduce((soma, i) => soma + i.preco * i.quantidade, 0)
    const valorDesconto = cupom ? Math.round(subtotal * cupom.percentual) / 100 : 0   // arredondado em centavos
    const total = subtotal - valorDesconto

    return (
        <CarrinhoContext.Provider
            value={{
                itens, totalItens, subtotal, valorDesconto, total, cupom,
                adicionar, alterarQuantidade, remover, ativarCupom, removerCupom,
            }}
        >
            {children}
        </CarrinhoContext.Provider>
    )
}

export function useCarrinho() {
    const contexto = useContext(CarrinhoContext)
    if (!contexto) {
        throw new Error("useCarrinho precisa estar dentro de <CarrinhoProvider>")
    }
    return contexto
}
