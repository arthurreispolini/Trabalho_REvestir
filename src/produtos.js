// Lista de produtos da loja.
// Para adicionar um produto novo, copie um bloco abaixo e troque os dados.
// categoria: "Masculino" | "Feminino" | "Acessórios" | "Calçados"

import destaque1 from "./assets/destaques/destaque1.jpg"
import destaque2 from "./assets/destaques/destaque2.png"
import destaque3 from "./assets/destaques/destaque3.png"
import destaque4 from "./assets/destaques/destaque4.png"

import camisetaMarromLisa from "./assets/pagecontent/camisa_marrom.png"
import camisetaMarromEstampa from "./assets/pagecontent/camisa_marrom_estampa.png"
import camisaJeansEtnica from "./assets/pagecontent/camisa_praia_azul.jpg"
import camisaPraiaLinho from "./assets/pagecontent/camisa_praia_branca.jpg"
import camisaFlanelaXadrez from "./assets/pagecontent/camisa_xadrez.jpg"

// Carrega todas as fotos das pastas assets/pagecontent e assets/produtos.
// foto("nome1", "nome2") usa a primeira que existir (sem precisar da extensão .jpg/.png).
// Se nenhuma existir, mostra a foto do destaque1 em vez de quebrar o site.
const arquivos = {
  ...import.meta.glob("./assets/produtos/*.{png,jpg,jpeg}", { eager: true, import: "default" }),
  ...import.meta.glob("./assets/pagecontent/*.{png,jpg,jpeg}", { eager: true, import: "default" }),
}
const limpar = (texto) => texto.toLowerCase().replace(/\s+/g, "")
const mapaFotos = {}
for (const [caminho, url] of Object.entries(arquivos)) {
  const nome = caminho.split("/").pop().replace(/\.(png|jpe?g)$/i, "")
  mapaFotos[limpar(nome)] = url   // pagecontent vem depois e vence se o nome for igual
}
const foto = (...nomes) => {
  for (const nome of nomes) {
    const url = mapaFotos[limpar(nome)]
    if (url) return url
  }
  return destaque1
}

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
  { id: 14, nome: "Camisa social off-white", preco: 189.99, imagem: foto("camisa_social_off_white"), categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 22, nome: "Camiseta básica marrom chocolate", preco: 129.99, imagem: camisetaMarromLisa, categoria: "Feminino", tamanhos: ROUPA },
  { id: 23, nome: "Camiseta estampa Estrela marrom", preco: 169.99, imagem: camisetaMarromEstampa, categoria: "Masculino", tamanhos: ROUPA },
  { id: 24, nome: "Camisa jeans manga curta étnica", preco: 229.99, imagem: camisaJeansEtnica, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },
  { id: 25, nome: "Camisa de praia linho estampada", preco: 199.99, imagem: camisaPraiaLinho, categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 26, nome: "Camisa xadrez flanela verde", preco: 219.99, imagem: camisaFlanelaXadrez, categoria: "Masculino", tamanhos: ["M", "G", "GG"] },

  // ---------- Calças e moletom ----------
  { id: 9, nome: "Calça cargo preta", preco: 249.99, imagem: foto("calca_cargo_preta"), categoria: "Masculino", tamanhos: ROUPA },
  { id: 10, nome: "Calça jogger bege", preco: 219.99, imagem: foto("calca_jogger_bege"), categoria: "Masculino", tamanhos: ["M", "G", "GG"] },
  { id: 11, nome: "Calça wide leg preta", preco: 239.99, imagem: foto("calca_wide_leg_preta"), categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 12, nome: "Calça alfaiataria cinza", preco: 279.99, imagem: foto("calca_alfaiataria_cinza"), categoria: "Feminino", tamanhos: ["P", "M", "G"] },
  { id: 13, nome: "Moletom REvestir", preco: 229.99, imagem: foto("moletom_revestir", "moletom_revestir_preto"), categoria: "Masculino", tamanhos: ROUPA },

  // ---------- Acessórios ----------
  { id: 15, nome: "Boné aba curva preto", preco: 79.99, imagem: foto("bone_aba_curva_preto", "bone_preto"), categoria: "Acessórios", tamanhos: UNICO },
  { id: 16, nome: "Cinto de couro marrom", preco: 119.99, imagem: foto("cinto_couro_marrom"), categoria: "Acessórios", tamanhos: UNICO },
  { id: 17, nome: "Carteira de couro preta", preco: 149.99, imagem: foto("carteira_couro_preta"), categoria: "Acessórios", tamanhos: UNICO },
  { id: 18, nome: "Bolsa transversal preta", preco: 199.99, imagem: foto("bolsa_tranversal_preta", "bolsa_transversal_preta"), categoria: "Acessórios", tamanhos: UNICO },

  // ---------- Calçados ----------
  { id: 19, nome: "Tênis branco minimalista", preco: 349.99, imagem: foto("tenis_branco_minimalista"), categoria: "Calçados", tamanhos: CALCADO },
  { id: 20, nome: "Sapato de couro preto", preco: 379.99, imagem: foto("sapato_couro_preto", "bota_couro_preta"), categoria: "Calçados", tamanhos: CALCADO },
  { id: 21, nome: "Mocassim marrom", preco: 329.99, imagem: foto("mocassim_marrom"), categoria: "Calçados", tamanhos: CALCADO },
]
