/* ============================================================
   MENU E FOTOS (js/menu.js)
   Pratos, descrições e preços. Para mudar um preço, procura o prato e altera o número em "preco".
   preco:0 significa "ainda sem preço" (aparece "Preço a confirmar").
   As fotos estão na pasta img/ e ligadas aqui, em FOTOS. Para pôr uma foto num prato, junta foto:FOTOS.nome.
   ============================================================ */
/* ============ FOTOS (incorporadas no ficheiro, por isso aparecem sempre) ============
   Para trocar uma foto, substitui o valor por um caminho, ex.: "fotos/nova.webp" */
/* as fotos ficam em ficheiros à parte (pasta img/): o navegador guarda-as em cache e a página abre muito mais depressa */
const RAIZ = /^https?:/.test(location.protocol) ? "/" : "./";
const FOTOS = {
  hero: RAIZ + "img/hero.webp",
  heroMovel: RAIZ + "img/hero-v-francesinha-especial.webp",   // topo no telemóvel (foto vertical)
  heroMPao: RAIZ + "img/hero-v-francesinha-em-pao.webp",
  heroMCachorroEspecial: RAIZ + "img/hero-v-cachorro-especial.webp",
  heroMCachorroChapa: RAIZ + "img/hero-v-cachorro-na-chapa.webp",
  heroMPrego: RAIZ + "img/hero-v-prego-em-prato.webp",
  heroMHamburguer: RAIZ + "img/hero-v-hamburguer-especial-2.webp",
  tosta: RAIZ + "img/tosta-mista.webp",
  cachorroChapa: RAIZ + "img/cachorro-na-chapa-2.webp",
  francesinhaPao: RAIZ + "img/francesinha-em-pao-2.webp",
  cachorroEspecial: RAIZ + "img/cachorro-especial-2.webp",
  heroPao: RAIZ + "img/hero-francesinha-em-pao-2.webp",
  heroCachorroEspecial: RAIZ + "img/hero-cachorro-especial-2.webp",
  heroPrego: RAIZ + "img/hero-prego-em-prato-2.webp",
  heroCachorroChapa: RAIZ + "img/hero-cachorro-na-chapa-2.webp",
  especial: RAIZ + "img/francesinha-especial-2.webp",
  superEspecial: RAIZ + "img/super-francesinha-especial-2.webp",
  meiaEspecial: RAIZ + "img/meia-francesinha-especial-2.webp",
  hamburguerPao: RAIZ + "img/hamburguer-em-pao.webp",
  hamburguerEspecial: RAIZ + "img/hamburguer-especial-2.webp",
  heroHamburguerEspecial: RAIZ + "img/hero-hamburguer-especial-2.webp",
  pregoPrato: RAIZ + "img/prego-em-prato.webp",
  sandesFiambre: RAIZ + "img/sandes-de-fiambre.webp",
  sandesQueijo: RAIZ + "img/sandes-de-queijo.webp",
  sandesMista: RAIZ + "img/sandes-mista.webp",
  pregoPaoOvo: RAIZ + "img/prego-em-pao-com-ovo.webp",
  picadinho: RAIZ + "img/picadinho-de-vitela-2.webp",
  meioPicadinho: RAIZ + "img/meio-picadinho-de-vitela.webp",
  cachorroPao: RAIZ + "img/cachorro-em-pao.webp",
  pregoPao: RAIZ + "img/prego-em-pao.webp",
  baguetaAtum: RAIZ + "img/baguete-de-atum.webp",
  omeleteCamarao: RAIZ + "img/omelete-de-camarao.webp",
  mousseChocolate: RAIZ + "img/mousse-de-chocolate-2.webp",
  babaCamelo: RAIZ + "img/baba-de-camelo-2.webp",
  cheesecakeLimao: RAIZ + "img/cheesecake-de-limao-2.webp",
  cheesecakeMaracuja: RAIZ + "img/cheesecake-de-maracuja-2.webp",
  natasCeu: RAIZ + "img/natas-do-ceu.webp",
  cheesecakeOreo: RAIZ + "img/cheesecake-de-oreo-2.webp",
  mousseOreo: RAIZ + "img/mousse-de-oreo-2.webp",
  cheesecakeFrutos: RAIZ + "img/cheesecake-de-frutos-vermelhos-2.webp",
  asinhas: RAIZ + "img/asinhas-de-frango.webp",
  salsichasOvo: RAIZ + "img/2-salsichas-com-batata-e-ovo.webp",
  hamburguerOvo: RAIZ + "img/hamburguer-com-ovo-e-batata.webp",
  miniPrego: RAIZ + "img/mini-prego-de-vitela-com-ovo.webp",
  hamburguerPicanha: RAIZ + "img/hamburguer-de-picanha-em-pao.webp",
  francesinhaChapa: RAIZ + "img/francesinha-na-chapa.webp",
  paoDeAlho: RAIZ + "img/pao-de-alho.webp",
  paoDeAlhoCBacon: RAIZ + "img/pao-de-alho-c-bacon.webp",
  torradaEmPaoDeForma: RAIZ + "img/torrada-em-pao-de-forma.webp",
  bagueteAmericana: RAIZ + "img/baguete-americana.webp",
  panadoPrato: RAIZ + "img/panado-em-prato.webp",
  pregoBagueteOvo: RAIZ + "img/prego-em-baguete-c-ovo.webp",
  saladaMista: RAIZ + "img/salada-mista.webp",
  bifeFrangoSalada: RAIZ + "img/bife-de-frango-c-salada-e-batata.webp",
  bolinhosBacalhau: RAIZ + "img/bolinhos-de-bacalhau.webp",
  miniSuperBock: RAIZ + "img/mini-super-bock.webp",
  superBock: RAIZ + "img/super-bock.webp",
  heineken: RAIZ + "img/heineken.webp",
  sagresBohemia: RAIZ + "img/sagres-bohemian.webp",
  grimbergen: RAIZ + "img/grimbergen.webp",
  erdinger: RAIZ + "img/erdinger.webp",
  tresMonts: RAIZ + "img/3-monts.webp",
  chimay: RAIZ + "img/chimay.webp",
  calheirosCruz: RAIZ + "img/calheiros-cruz-tinto.webp",
  planalto: RAIZ + "img/planalto-branco.webp",
  ventoz: RAIZ + "img/ventoz-vinho-verde.webp",
  terrasDoDemo: RAIZ + "img/terras-do-demo.webp",
  murganheira: RAIZ + "img/espumante-murganheira.webp"
};

/* ============ DADOS DO MENU (edita nomes, preços e descrições) ============ */
const MENU = {
  /* Preços e descrições conforme o menu do café. preco:0 = ainda sem preço. Campos opcionais: foto:FOTOS.nome */
  "Francesinhas": [
    {nome:"Super Francesinha Especial", desc:"Pão, bife de vitela, salsicha, chouriço, fiambre, queijo, ketchup, mostarda, ovo e molho de francesinha. Com batata.", preco:13.5, foto:FOTOS.superEspecial},
    {nome:"Francesinha Especial", desc:"Pão, bife de vitela, chouriço, fiambre, queijo, ketchup, mostarda, ovo e molho de francesinha. Com batata.", preco:12.0, foto:FOTOS.especial, nota:"O nosso prato estrela, feito com o nosso molho caseiro."},
    {nome:"Meia Francesinha Especial", desc:"Pão, bife de vitela, chouriço, fiambre, queijo, ketchup, mostarda, ovo e molho de francesinha. Com batata.", preco:8.75, foto:FOTOS.meiaEspecial},
    {nome:"Francesinha Especial de Frango", desc:"Pão, bife de frango, chouriço, fiambre, queijo, ketchup, mostarda, ovo e molho de francesinha. Com batata.", preco:10.5, foto:FOTOS.especial},
    {nome:"Francesinha Especial de Camarão", desc:"Pão, bife de vitela, camarão, chouriço, fiambre, queijo, ketchup, mostarda, ovo e molho de francesinha. Com batata.", preco:15.5, foto:FOTOS.especial},
    {nome:"Francesinha na Chapa", desc:"Pão, bife de vitela, fiambre, queijo, ovo e molho de francesinha. Com batata.", preco:11.75, foto:FOTOS.francesinhaChapa},
    {nome:"Francesinha em Pão", desc:"Pão barrado com molho de francesinha, chouriço, ketchup, mostarda, queijo e fiambre.", preco:4.75, foto:FOTOS.francesinhaPao}
  ],
  "Pregos": [
    {nome:"Prego em Pão", desc:"Pão, bife de vitela, fiambre e queijo.", preco:5.75, foto:FOTOS.pregoPao},
    {nome:"Prego em Pão c/ Ovo", desc:"Pão, bife de vitela, fiambre, queijo e ovo.", preco:6.5, foto:FOTOS.pregoPaoOvo},
    {nome:"Prego em Prato", desc:"Bife de vitela, fiambre, queijo, alface, tomate e ovo. Com batata.", preco:12.5, foto:FOTOS.pregoPrato}
  ],
  "Bifes e Panados": [
    {nome:"Bife de Frango em Pão", desc:"Pão, bife de frango, fiambre e queijo.", preco:4.0},
    {nome:"Panado no Pão", desc:"Pão, panado de porco, fiambre e queijo.", preco:2.75},
    {nome:"Panado em Prato", desc:"Panado de porco, fiambre, queijo e ovo. Com batata.", preco:10.0, foto:FOTOS.panadoPrato}
  ],
  "Cachorros": [
    {nome:"Cachorro em Pão", desc:"Pão barrado com molho de francesinha, salsicha, fiambre, queijo, ketchup e mostarda.", preco:4.75, foto:FOTOS.cachorroPao},
    {nome:"Cachorro Especial", desc:"Pão, salsicha, fiambre, queijo, ketchup, mostarda e molho de francesinha. Com batata.", preco:11.0, foto:FOTOS.cachorroEspecial},
    {nome:"Cachorro na Chapa", desc:"Pão, salsicha, fiambre, queijo e molho de francesinha. Com batata.", preco:11.0, foto:FOTOS.cachorroChapa}
  ],
  "Hambúrgueres": [
    {nome:"Hambúrguer em Pão", desc:"Pão, hambúrguer, alface, tomate, queijo, fiambre, ovo, ketchup e mostarda.", preco:5.75, foto:FOTOS.hamburguerPao},
    {nome:"Hambúrguer Especial", desc:"Pão, hambúrguer, fiambre, queijo, alface, tomate, ovo, ketchup, mostarda e molho de francesinha. Com batata.", preco:11.5, foto:FOTOS.hamburguerEspecial},
    {nome:"Hambúrguer de Picanha em Pão", desc:"Pão, hambúrguer, fiambre, queijo cheddar, alface, tomate, bacon e molho Big Burger. Com batata.", preco:10.5, foto:FOTOS.hamburguerPicanha}
  ],
  "Baguetes": [
    {nome:"Prego em Baguete c/ Ovo", desc:"Baguete, bife de vitela, fiambre, queijo e ovo.", preco:9.5, foto:FOTOS.pregoBagueteOvo},
    {nome:"Baguete de Atum", desc:"Baguete, maionese, alface, tomate, fiambre, queijo, atum e ovo.", preco:5.0, foto:FOTOS.baguetaAtum},
    {nome:"Baguete Americana", desc:"Baguete, maionese, alface, tomate, fiambre, queijo e ovo.", preco:4.75, foto:FOTOS.bagueteAmericana}
  ],
  "Sandes e Tostas": [
    {nome:"Sandes de Fiambre", desc:"Pão e fiambre.", preco:1.5, foto:FOTOS.sandesFiambre},
    {nome:"Sandes de Queijo", desc:"Pão e queijo.", preco:1.6, foto:FOTOS.sandesQueijo},
    {nome:"Sandes Mista", desc:"Pão, queijo e fiambre.", preco:2.5, foto:FOTOS.sandesMista},
    {nome:"Torrada em Pão de Forma", desc:"Pão de forma barrado com manteiga.", preco:1.3, foto:FOTOS.torradaEmPaoDeForma},
    {nome:"Tosta Mista", desc:"Pão barrado com manteiga, queijo e fiambre.", preco:3.5, foto:FOTOS.tosta}
  ],
  "Omeletes": [
    {nome:"Omelete Mista", desc:"Ovo, alface, tomate, cenoura, milho, fiambre e queijo. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:9.5},
    {nome:"Omelete de Fiambre", desc:"Ovo, alface, tomate, cenoura, milho e fiambre. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:8.75},
    {nome:"Omelete de Queijo", desc:"Ovo, alface, tomate, cenoura, milho e queijo. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:9.0},
    {nome:"Omelete de Camarão", desc:"Ovo, camarão, alface, tomate, cenoura, milho, queijo e fiambre. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:14.0, foto:FOTOS.omeleteCamarao}
  ],
  "Saladas": [
    {nome:"Salada Mista", desc:"Alface, tomate, cenoura, milho, fiambre e queijo. Molho à escolha: iogurte ou azeite e vinagre.", preco:7.0, foto:FOTOS.saladaMista},
    {nome:"Salada de Atum", desc:"Alface, tomate, cenoura, milho e atum. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:7.5},
    {nome:"Bife de Frango c/ Salada e Batata", desc:"Bife de frango, alface, tomate, fiambre, queijo, cenoura e milho. Com batata. Molho à escolha: iogurte ou azeite e vinagre.", preco:9.25, foto:FOTOS.bifeFrangoSalada}
  ],
  "Picadinhos": [
    {nome:"Picadinho de Vitela", desc:"Carne de vitela, salsicha, chouriço, pickles, azeitonas e molho de francesinha. Com batata.", preco:12.0, foto:FOTOS.picadinho},
    {nome:"Meio Picadinho de Vitela", desc:"Carne de vitela, salsicha, chouriço, pickles, azeitonas e molho de francesinha. Com batata.", preco:8.75, foto:FOTOS.meioPicadinho}
  ],
  "Entradas": [
    {nome:"Pão de Alho", desc:"", preco:2.75, foto:FOTOS.paoDeAlho},
    {nome:"Pão de Alho c/ Bacon", desc:"Com bacon.", preco:4.5, foto:FOTOS.paoDeAlhoCBacon},
    {nome:"Asinhas de Frango", desc:"Asinhas de frango fritas.", preco:4.5, foto:FOTOS.asinhas},
    {nome:"Rissóis de Carne", desc:"6 rissóis de carne.", preco:4.2},
    {nome:"Bolinhos de Bacalhau", desc:"6 bolinhos de bacalhau.", preco:4.8, foto:FOTOS.bolinhosBacalhau}
  ],
  "Menu Infantil": [
    {nome:"Mini Prego de Vitela com Ovo", desc:"Mini prego de vitela com ovo.", preco:8.75, foto:FOTOS.miniPrego},
    {nome:"Bife de Frango com Batata", desc:"Bife de frango com batata.", preco:5.5},
    {nome:"2 Salsichas com Batata e Ovo", desc:"Duas salsichas com batata e ovo.", preco:4.5, foto:FOTOS.salsichasOvo},
    {nome:"Hambúrguer com Ovo e Batata", desc:"Hambúrguer com ovo e batata.", preco:4.75, foto:FOTOS.hamburguerOvo}
  ],
  "Sobremesas": [
    {nome:"Mousse de Chocolate", desc:"Mousse de chocolate com granulado.", preco:2.5, foto:FOTOS.mousseChocolate},
    {nome:"Baba de Camelo", desc:"Doce cremoso de leite condensado com frutos secos.", preco:2.5, foto:FOTOS.babaCamelo},
    {nome:"Cheesecake de Limão", desc:"Cheesecake cremoso com cobertura de limão.", preco:2.5, foto:FOTOS.cheesecakeLimao},
    {nome:"Cheesecake de Maracujá", desc:"Cheesecake cremoso com cobertura de maracujá.", preco:2.5, foto:FOTOS.cheesecakeMaracuja},
    {nome:"Cheesecake de Oreo", desc:"Cheesecake cremoso com bolacha Oreo.", preco:2.5, foto:FOTOS.cheesecakeOreo},
    {nome:"Cheesecake de Frutos Vermelhos", desc:"Cheesecake cremoso com cobertura de frutos vermelhos.", preco:2.5, foto:FOTOS.cheesecakeFrutos},
    {nome:"Mousse de Oreo", desc:"Mousse cremosa com bolacha Oreo.", preco:2.5, foto:FOTOS.mousseOreo},
    {nome:"Natas do Céu", desc:"Sobremesa cremosa com bolacha.", preco:2.5, foto:FOTOS.natasCeu}
  ],
  "Bebidas": [
    {nome:"Mini Super Bock", desc:"Cerveja.", preco:1.2, foto:FOTOS.miniSuperBock},
    {nome:"Super Bock", desc:"Cerveja.", preco:1.5, foto:FOTOS.superBock},
    {nome:"Heineken", desc:"Cerveja.", preco:1.5, foto:FOTOS.heineken},
    {nome:"Sagres Bohemia", desc:"Cerveja.", preco:2.2, foto:FOTOS.sagresBohemia},
    {nome:"Grimbergen", desc:"Cerveja de abadia belga.", preco:5.0, foto:FOTOS.grimbergen},
    {nome:"Erdinger", desc:"Cerveja de trigo alemã.", preco:5.0, foto:FOTOS.erdinger},
    {nome:"3 Monts", desc:"Cerveja francesa da Flandres.", preco:10.0, foto:FOTOS.tresMonts},
    {nome:"Chimay", desc:"Cerveja trapista belga.", preco:17.5, foto:FOTOS.chimay},
    {nome:"Calheiros Cruz Tinto", desc:"Vinho tinto maduro do Douro.", preco:10.0, foto:FOTOS.calheirosCruz},
    {nome:"Planalto Branco", desc:"Vinho branco maduro do Douro.", preco:10.0, foto:FOTOS.planalto},
    {nome:"Vento'z Vinho Verde", desc:"Vinho verde branco.", preco:12.5, foto:FOTOS.ventoz},
    {nome:"Terras do Demo", desc:"Vinho da região Távora-Varosa.", preco:17.0, foto:FOTOS.terrasDoDemo},
    {nome:"Espumante Murganheira", desc:"Vinho espumante da região Távora-Varosa.", preco:22.5, foto:FOTOS.murganheira}
  ]
};
