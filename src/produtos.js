// Lista de produtos da loja.
// Para adicionar um produto novo, copie um bloco abaixo e troque os dados.
// categoria: "Masculino" | "Feminino" | "Acessórios" | "Calçados"

import destaque1 from "./assets/destaques/destaque1.jpg"
import destaque2 from "./assets/destaques/destaque2.png"
import destaque3 from "./assets/destaques/destaque3.png"
import destaque4 from "./assets/destaques/destaque4.png"

import calcaCargoPreta from "./assets/produtos/calca_cargo_preta.png"
import calcaJoggerBege from "./assets/produtos/calca_jogger_bege.png"
import calcaWideLegPreta from "./assets/produtos/calca_wide_leg_preta.png"
import calcaAlfaiatariaCinza from "./assets/produtos/calca_alfaiataria_cinza.png"
import moletomPreto from "./assets/produtos/moletom_revestir_preto.png"
import camisaSocial from "./assets/produtos/camisa_social_off_white.png"
import bonePreto from "./assets/produtos/bone_preto.png"
import cintoCouro from "./assets/produtos/cinto_couro_marrom.png"
import carteiraCouro from "./assets/produtos/carteira_couro_preta.png"
import bolsaTransversal from "./assets/produtos/bolsa_transversal_preta.png"
import tenisBranco from "./assets/produtos/tenis_branco_minimalista.png"
import botaCouro from "./assets/produtos/bota_couro_preta.png"
import mocassimMarrom from "./assets/produtos/mocassim_marrom.png"

import camisetaMarromLisa from "./assets/produtos/camiseta_marrom_lisa.jpg"
import camisetaMarromEstampa from "./assets/produtos/camiseta_marrom_estampa.jpg"
import camisaJeansEtnica from "./assets/produtos/camisa_jeans_etnica.jpg"
import camisaPraiaLinho from "./assets/produtos/camisa_praia_linho_estampada.jpg"
import camisaFlanelaXadrez from "./assets/produtos/camisa_flanela_xadrez.jpg"

const ROUPA = ["P", "M", "G", "GG"]
const CALCADO = ["38", "39", "40", "41", "42", "43"]
const UNICO = ["Único"]

export const produtos = [
  // ---------- Camisas ----------
  { id: 1, nome: "Camisa oversized branca", preco: 159.99, imagem: destaque1, categoria: "Masculino", tamanhos: ["P", "M", "G"] },
  { id: 2, nome: "Camisa oversized cinza escura", preco: 159.99, imagem: destaque2, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },
  { id: 3, nome: "Camisa oversized marrom escura", preco: 159.99, imagem: destaque3, categoria: "Masculino", tamanhos: ["P", "M"] },
  { id: 4, nome: "Camisa oversized bege", preco: 159.99, imagem: destaque4, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 5, nome: "Camisa básica branca", preco: 129.99, imagem: destaque1, categoria: "Masculino", tamanhos: ["M", "G"] },
  { id: 6, nome: "Camisa básica preta", preco: 129.99, imagem: destaque2, categoria: "Feminino", tamanhos: ["P", "M"] },
  { id: 7, nome: "Camisa casual marrom", preco: 139.99, imagem: destaque3, categoria: "Masculino", tamanhos: ["G", "GG"] },
  { id: 8, nome: "Camisa oversized bege", preco: 149.99, imagem: destaque4, categoria: "Feminino", tamanhos: ROUPA },
  { id: 14, nome: "Camisa social off-white", preco: 189.99, imagem: camisaSocial, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 22, nome: "Camiseta básica marrom chocolate", preco: 129.99, imagem: camisetaMarromLisa, categoria: "Feminino", tamanhos: ROUPA },
  { id: 23, nome: "Camiseta estampa Estrela marrom", preco: 169.99, imagem: camisetaMarromEstampa, categoria: "Masculino", tamanhos: ROUPA },
  { id: 24, nome: "Camisa jeans manga curta étnica", preco: 229.99, imagem: camisaJeansEtnica, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },
  { id: 25, nome: "Camisa de praia linho estampada", preco: 199.99, imagem: camisaPraiaLinho, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 26, nome: "Camisa xadrez flanela verde", preco: 219.99, imagem: camisaFlanelaXadrez, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },

  // ---------- Calças e moletom ----------
  { id: 9, nome: "Calça cargo preta", preco: 249.99, imagem: calcaCargoPreta, categoria: "Masculino", tamanhos: ROUPA },
  { id: 10, nome: "Calça jogger bege", preco: 219.99, imagem: calcaJoggerBege, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },
  { id: 11, nome: "Calça wide leg preta", preco: 239.99, imagem: calcaWideLegPreta, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 12, nome: "Calça alfaiataria cinza", preco: 279.99, imagem: calcaAlfaiatariaCinza, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 13, nome: "Moletom REvestir", preco: 229.99, imagem: moletomPreto, categoria: "Masculino", tamanhos: ROUPA },

  // ---------- Acessórios ----------
  { id: 15, nome: "Boné aba curva preto", preco: 79.99, imagem: bonePreto, categoria: "Acessórios", tamanhos: UNICO },
  { id: 16, nome: "Cinto de couro marrom", preco: 119.99, imagem: cintoCouro, categoria: "Acessórios", tamanhos: UNICO },
  { id: 17, nome: "Carteira de couro preta", preco: 149.99, imagem: carteiraCouro, categoria: "Acessórios", tamanhos: UNICO },
  { id: 18, nome: "Bolsa transversal preta", preco: 199.99, imagem: bolsaTransversal, categoria: "Acessórios", tamanhos: UNICO },

  // ---------- Calçados ----------
  { id: 19, nome: "Tênis branco minimalista", preco: 349.99, imagem: tenisBranco, categoria: "Calçados", tamanhos: CALCADO },
  { id: 20, nome: "Bota de couro preta", preco: 449.99, imagem: botaCouro, categoria: "Calçados", tamanhos: CALCADO },
  { id: 21, nome: "Mocassim marrom", preco: 329.99, imagem: mocassimMarrom, categoria: "Calçados", tamanhos: CALCADO },
]
