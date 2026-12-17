// ============================================================
//  CONFIGURAÇÃO DA LOJA — troque aqui
// ============================================================
const LOJA = {
  nome: "Ana B Multimarcas",
  // Número com 55 + DDD + número, só dígitos.
  whatsapp: "5598984477458",
  telefoneVisivel: "(98) 98447-7458", // como o número aparece escrito no site
  cidade: "Barreirinhas e Paulino Neves - MA",
  // As duas lojas: cada uma com o seu Instagram
  lojas: [
    { cidade: "Barreirinhas",  instagram: "https://www.instagram.com/anabmultimarcasbhs/",  instagramNome: "@anabmultimarcasbhs" },
    { cidade: "Paulino Neves", instagram: "https://www.instagram.com/anab_multimarcas.oa/", instagramNome: "@anab_multimarcas.oa" }
  ],
  entregas: "Chapadinha, Tutoia, São Luís, Brejo e Parnaíba",
  endereco: "", // ex: "Rua tal, 123 - Centro". Deixe vazio para não mostrar.
  horario: "Segunda a Sábado, 8h às 18h" // EXEMPLO — trocar pelo real
};

// ============================================================
//  BANNER GRANDE (carrossel do topo)
//  imagem: foto do perfume sem fundo (WEBP), aparece à direita girando em 3D
//  produto: id do perfume da foto — tocar na foto abre esse perfume
//  titulo: pode ficar vazio ("") — aí o texto aparece maior, no lugar do título
//  animacao: true = no lugar da foto, o perfume borrifa e forma o logo (js/banner-logo.js); tempo: quanto fica na tela (ms)
//  categoria: o botão e o resto do banner mostram essa categoria (vazio = todos)
// ============================================================
const BANNERS = [
  { tag: "", titulo: "", texto: "Os melhores perfumes árabes, de Barreirinhas e Paulino Neves para você.", botao: "Ver perfumes", categoria: "", imagem: "imagens/banners/asad-black.webp", produto: 22,
    animacao: true, logo: "imagens/banners/anab-logo.webp", tempo: 8000 },
  { tag: "Para ela", titulo: "Fragrâncias doces e marcantes", texto: "Alta fixação para quem gosta de ser lembrada.", botao: "Ver femininos", categoria: "feminino", imagem: "imagens/banners/emaan.webp", produto: 1 },
  { tag: "Destaque", titulo: "Ameerati Gold", texto: "Doce, elegante e marcante — da Al Wataniah.", botao: "Ver femininos", categoria: "feminino", imagem: "imagens/banners/ameerati.webp", produto: 3 }
];

// ============================================================
//  MINI BANNERS (4 quadros entre as vitrines)
// ============================================================
const MINI_BANNERS = [
  { titulo: "Perfumes Femininos", texto: "Florais, doces e marcantes", categoria: "feminino", imagem: "imagens/produtos/intrude.jpg" },
  { titulo: "Perfumes Masculinos", texto: "Amadeirados e intensos", categoria: "masculino", imagem: "imagens/produtos/asad-bourbon.jpg" },
  { titulo: "Unissex", texto: "Para todos os estilos", categoria: "unissex", imagem: "imagens/produtos/odyssey-limoni.jpg" },
  { titulo: "Ver tudo", texto: "Todos os perfumes da loja", categoria: "todos", imagem: "imagens/produtos/badee-al-oud-amethyst.jpg" }
];

// ============================================================
//  PRODUTOS
//  categoria: feminino | masculino | unissex
//  imagem: caminho da foto, ex: "imagens/produtos/emaan.jpg"
//  precoAntigo: deixe 0 se não estiver em promoção
//  novidade: posição em "Novidades selecionadas para você" (1, 2, 3...; 0 = não aparece)
//  destaque: posição em "Ana B recomenda" (1, 2, 3...; 0 = não aparece)
//  Dica: não repita o mesmo perfume nas duas vitrines nem nos banners lá de cima.
//  Os que estão com preco: 0 ainda não têm valor — é só trocar o 0.
// ============================================================
const PRODUTOS = [
  { id: 1,  nome: "Emaan",                       marca: "Lattafa",         categoria: "feminino",  preco: 314.90, precoAntigo: 0, imagem: "imagens/produtos/emaan.jpg",                novidade: 0, destaque: 0 },
  { id: 2,  nome: "Atheeri",                     marca: "Lattafa",         categoria: "unissex",   preco: 549.90, precoAntigo: 0, imagem: "imagens/produtos/atheeri.jpg",              novidade: 0, destaque: 5 },
  { id: 3,  nome: "Ameerati Gold",               marca: "Al Wataniah",     categoria: "feminino",  preco: 280.00, precoAntigo: 0, imagem: "imagens/produtos/ameerati.jpg",             novidade: 0, destaque: 0 },
  { id: 4,  nome: "Hayaati Florence",            marca: "Lattafa",         categoria: "feminino",  preco: 274.90, precoAntigo: 0, imagem: "imagens/produtos/hayaati-florence.jpg",     novidade: 1, destaque: 0 },
  { id: 5,  nome: "Sabah Valentine",     marca: "Al Wataniah",     categoria: "feminino",  preco: 319.90, precoAntigo: 0, imagem: "imagens/produtos/sabah-valentine.jpg",      novidade: 0, destaque: 2 },
  { id: 6,  nome: "Sabah Garden of Eden", marca: "Al Wataniah",    categoria: "feminino",  preco: 349.90, precoAntigo: 0, imagem: "imagens/produtos/sabah-garden-of-eden.jpg", novidade: 7, destaque: 0 },
  { id: 7,  nome: "Sabah Sugar",         marca: "Al Wataniah",     categoria: "feminino",  preco: 280.00, precoAntigo: 0, imagem: "imagens/produtos/sabah-sugar.jpg",          novidade: 0, destaque: 0 },
  { id: 8,  nome: "Durrat AL Aroos",             marca: "Al Wataniah",     categoria: "feminino",  preco: 289.90, precoAntigo: 0, imagem: "imagens/produtos/durrat-al-aroos.jpg",      novidade: 0, destaque: 7 },
  { id: 9,  nome: "Badee AL Oud Sublime",        marca: "Lattafa",         categoria: "unissex",   preco: 320.00, precoAntigo: 0, imagem: "imagens/produtos/badee-al-oud-sublime.jpg", novidade: 0, destaque: 3 },
  { id: 10, nome: "Léonie",                      marca: "Maison Alhambra", categoria: "feminino",  preco: 398.00, precoAntigo: 0, imagem: "imagens/produtos/leonie.jpg",               novidade: 5, destaque: 0 },
  { id: 11, nome: "Odyssey Homme",               marca: "Armaf",           categoria: "masculino", preco: 340.00, precoAntigo: 0, imagem: "imagens/produtos/odyssey-homme.jpg",        novidade: 0, destaque: 6 },
  { id: 12, nome: "Odyssey Candee",              marca: "Armaf",           categoria: "feminino",  preco: 319.90, precoAntigo: 0, imagem: "imagens/produtos/odyssey-candee.jpg",       novidade: 3, destaque: 0 },
  { id: 13, nome: "Odyssey Mandarinsky",         marca: "Armaf",           categoria: "unissex",   preco: 370.00, precoAntigo: 0, imagem: "imagens/produtos/odyssey-mandarinsky.jpg",  novidade: 8, destaque: 0 },
  { id: 14, nome: "Odyssey Limoni",              marca: "Armaf",           categoria: "unissex",   preco: 320.00, precoAntigo: 0, imagem: "imagens/produtos/odyssey-limoni.jpg",       novidade: 0, destaque: 0 },
  { id: 15, nome: "Atlas Lattafa",                       marca: "Lattafa",         categoria: "unissex",   preco: 389.90, precoAntigo: 0, imagem: "imagens/produtos/atlas-lattafa.jpg",        novidade: 4, destaque: 0 },
  { id: 16, nome: "Watani Noir",                 marca: "Al Wataniah",     categoria: "masculino", preco: 289.00, precoAntigo: 0, imagem: "imagens/produtos/watani-noir.jpg",          novidade: 0, destaque: 4 },
  { id: 17, nome: "Yeah Man",                          marca: "Maison Alhambra", categoria: "masculino", preco: 289.00, precoAntigo: 0, imagem: "imagens/produtos/yeah-man.jpg",             novidade: 2, destaque: 0 },
  { id: 18, nome: "Club de Nuit - Élite",                marca: "Armaf",           categoria: "masculino", preco: 520.00, precoAntigo: 0, imagem: "imagens/produtos/club-de-nuit-elite.jpg",   novidade: 0, destaque: 1 },
  { id: 19, nome: "Al Noble - Ameer",              marca: "Lattafa",         categoria: "unissex",   preco: 329.90, precoAntigo: 0, imagem: "imagens/produtos/al-noble-ameer.jpg",       novidade: 0, destaque: 8 },
  { id: 20, nome: "Al Noble - Wazeer",             marca: "Lattafa",         categoria: "masculino", preco: 329.90, precoAntigo: 0, imagem: "imagens/produtos/al-noble-wazeer.jpg",      novidade: 6, destaque: 0 },

  // ----- ainda sem preço (trocar o 0 quando tiver o valor) -----
  { id: 21, nome: "Kit Asad Lattafa - 4 unidades - 5ml",                    marca: "Lattafa",         categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/kit-asad-lattafa-4-unidadas-5ml.jpg", novidade: 0, destaque: 0 },
  { id: 22, nome: "Asad Black",                  marca: "Lattafa",         categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/asad-black.jpg",               novidade: 0, destaque: 0 },
  { id: 23, nome: "Asad Bourbon",                marca: "Lattafa",         categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/asad-bourbon.jpg",             novidade: 0, destaque: 0 },
  { id: 24, nome: "Badee AL Oud Amethyst",       marca: "Lattafa",         categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/badee-al-oud-amethyst.jpg",    novidade: 0, destaque: 0 },
  { id: 25, nome: "Badee AL Oud For Glory",      marca: "Lattafa",         categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/badee-al-oud-for-glory.jpg",   novidade: 0, destaque: 0 },
  { id: 26, nome: "Khamrah Lattafa",                     marca: "Lattafa",         categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/khamrah-lattafa.jpg",          novidade: 0, destaque: 0 },
  { id: 27, nome: "Qaed al Fursan - Lattafa",               marca: "Lattafa",         categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/qaed-al-fursan-lattafa.jpg",   novidade: 0, destaque: 0 },
  { id: 28, nome: "Bidaya Elliur",               marca: "Bidaya",          categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/bidaya-elliur.jpg",            novidade: 0, destaque: 0 },
  { id: 29, nome: "Bidaya Gris",                 marca: "Bidaya",          categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/bidaya-gris.jpg",              novidade: 0, destaque: 0 },
  { id: 30, nome: "Bidaya Maktub Gold",          marca: "Bidaya",          categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/bidaya-maktub-gold.jpg",       novidade: 0, destaque: 0 },
  { id: 31, nome: "Club de nuit Intense man",                        marca: "Armaf",           categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/club-de-nuit-intense-man.jpg", novidade: 0, destaque: 0 },
  { id: 32, nome: "Glacier Bold",                marca: "Maison Alhambra", categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/glacier-bold.jpg",             novidade: 0, destaque: 0 },
  { id: 33, nome: "Intrude",                     marca: "Maison Alhambra", categoria: "feminino",  preco: 0, precoAntigo: 0, imagem: "imagens/produtos/intrude.jpg",                  novidade: 0, destaque: 0 },
  { id: 34, nome: "Hawas Black",                                     marca: "Rasasi",          categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/hawas-black.jpg",              novidade: 0, destaque: 0 },
  { id: 35, nome: "Legacy - Maison Asrar",     marca: "Maison Asrar",    categoria: "unissex",   preco: 0, precoAntigo: 0, imagem: "imagens/produtos/legacy-maison-asrar.jpg",      novidade: 0, destaque: 0 },
  { id: 36, nome: "Liquid Brun",                                     marca: "French Avenue",   categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/liquid-brun.jpg",              novidade: 0, destaque: 0 },
  { id: 37, nome: "Rayhaan Elixir",                                  marca: "Rayhaan",         categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/rayhaan-elixir.jpg",           novidade: 0, destaque: 0 },
  { id: 38, nome: "Rayhaan - Pacific Aura",     marca: "Rayhaan",         categoria: "masculino", preco: 0, precoAntigo: 0, imagem: "imagens/produtos/rayhaan-pacific-aura.jpg",     novidade: 0, destaque: 0 },
  { id: 39, nome: "Sabah AL Ward",               marca: "Al Wataniah",     categoria: "feminino",  preco: 0, precoAntigo: 0, imagem: "imagens/produtos/sabah-al-ward.jpg",            novidade: 0, destaque: 0 },
  { id: 40, nome: "Sabah Delilah",       marca: "Al Wataniah",     categoria: "feminino",  preco: 0, precoAntigo: 0, imagem: "imagens/produtos/sabah-delilah.jpg",            novidade: 0, destaque: 0 }
];

// imagem: foto da bolinha da categoria
const CATEGORIAS = {
  feminino:  { nome: "Perfume Feminino",  imagem: "imagens/produtos/sabah-sugar.jpg" },
  masculino: { nome: "Perfume Masculino", imagem: "imagens/produtos/hawas-black.jpg" },
  unissex:   { nome: "Unissex",           imagem: "imagens/produtos/khamrah-lattafa.jpg" }
};
