// Regras da campanha de doação. Para mudar os descontos ou o nome da ONG, edite só este arquivo.

export const NOME_ONG = "nossa ONG parceira"   // troque quando a ONG tiver nome

export const FAIXAS_DESCONTO = [
  { min: 1, max: 2, percentual: 10, rotulo: "1 a 2 peças" },
  { min: 3, max: 5, percentual: 15, rotulo: "3 a 5 peças" },
  { min: 6, max: Infinity, percentual: 20, rotulo: "6 peças ou mais" },
]

export function percentualPorPecas(quantidade) {
  const faixa = FAIXAS_DESCONTO.find((f) => quantidade >= f.min && quantidade <= f.max)
  return faixa ? faixa.percentual : 0
}

export function gerarCodigo(percentual) {
  const letras = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"
  let sufixo = ""
  for (let i = 0; i < 4; i++) {
    sufixo += letras[Math.floor(Math.random() * letras.length)]
  }
  return `DOE${percentual}-${sufixo}`
}
