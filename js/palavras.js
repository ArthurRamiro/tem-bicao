/*
  BANCO DE PALAVRAS DO "TEM BICÃO!"

  Cada LINHA é um grupo de palavras parecidas, separadas por vírgula. Em cada partida o jogo
  sorteia um grupo e, dentro dele, duas palavras. Uma linha com 5 palavras rende 10 duplas.

  O começo da linha diz de onde ela é e o nível. Exemplo: BR1
    BR  coisas e pessoas do Brasil
    MU  coisas e pessoas do resto do mundo
    AM  ambos, o que existe aqui e lá fora (dia a dia)
    1 fácil (todo mundo conhece), 2 médio, 3 difícil

  Para acrescentar: escreva uma linha nova na categoria certa, com 2 ou mais palavras.
  Pessoas: use o nome completo, ou explique entre parênteses. Ex.: Marcos (goleiro).
  Use palavras diretas (coisa, lugar, bicho, pessoa, ação), nunca frases ou situações.
  Regra de ouro: QUALQUER dupla da linha precisa ser parecida, mas não a mesma coisa.
*/
const BANCO = {
  doces: { nome: "Doces e sobremesas", texto: `
BR1: Brigadeiro, Beijinho, Cajuzinho, Olho de sogra, Bicho de pé
BR1: Pudim, Manjar, Quindim, Ambrosia
BR1: Paçoca, Pé de moleque, Torrone, Cocada
BR1: Goiabada, Marmelada, Bananada, Doce de leite
BR1: Sorvete, Picolé, Açaí, Sacolé, Raspadinha
BR1: Bolo de cenoura, Bolo de fubá, Bolo de chocolate, Bolo de milho
BR1: Churros, Sonho, Rosquinha, Bolinho de chuva
BR1: Romeu e Julieta, Queijo com mel, Queijo com doce de leite
BR1: Arroz doce, Canjica, Curau, Mingau
BR1: Rapadura, Açúcar mascavo, Caldo de cana
BR1: Maria-mole, Suspiro, Marshmallow
BR1: Doce de abóbora, Doce de mamão, Doce de cidra
BR3: Bolo de rolo, Cartola nordestina, Bolo Souza Leão, Nego bom
BR2: Pé de moça, Quebra-queixo, Puxa-puxa, Bala de coco
BR1: Geladinho gourmet, Açaí na tigela, Creme de cupuaçu
BR1: Broa de milho, Bolo de mandioca, Pamonha doce
BR1: Bolo de banana, Bolo de laranja, Bolo de coco, Bolo de maçã
BR1: Bolo formigueiro, Bolo mármore, Bolo de paçoca, Bolo de amendoim
BR1: Bolo prestígio, Bolo floresta negra, Bolo de brigadeiro, Bolo de morango
BR1: Picolé de uva, Picolé de limão, Picolé de coco, Picolé de groselha
BR1: Sorvete de flocos, Sorvete de creme, Sorvete de morango, Sorvete napolitano
BR1: Taça de sorvete, Casquinha, Sundae, Banana split
BR1: Brigadeirão, Torta de bolacha, Palha italiana, Bolo de pote
BR1: Doce de banana, Doce de figo, Doce de batata-doce, Doce de laranja
BR1: Sequilho, Casadinho, Bem-casado, Biscoito amanteigado
BR1: Cuca de banana, Torta de banana, Banana frita, Banana assada
BR1: Tapioca doce, Crepe de chocolate, Pastel de banana, Pizza de chocolate
BR1: Granulado, Coco ralado, Cacau em pó, Paçoca esfarelada
BR1: Mousse de maracujá, Mousse de limão, Mousse de chocolate
MU2: Tiramisù, Gelato, Panna cotta, Cannoli
MU2: Macaron, Petit gateau, Crème brûlée, Profiteroles
MU1: Cheesecake, Donut, Cupcake, Muffin
MU2: Queijada, Pastel de nata, Toucinho do céu, Ovos moles
AM1: Pavê, Mousse, Torta de limão, Torta holandesa, Torta de morango
AM1: Pirulito, Bala, Chiclete, Jujuba, Pastilha
AM1: Chocolate branco, Chocolate ao leite, Chocolate amargo
AM1: Bombom, Trufa, Alfajor, Pão de mel
AM1: Panetone, Chocotone, Bolo de Natal
AM1: Algodão doce, Maçã do amor, Pipoca doce
AM1: Leite condensado, Creme de leite, Chantilly, Leite ninho
AM1: Mel, Melado, Calda de caramelo, Cobertura de sorvete
AM1: Gelatina, Sagu, Iogurte, Danoninho
AM1: Brownie, Bolo de caneca, Cookie, Bolo gelado
AM1: Ovo de Páscoa, Coelho de chocolate, Caixa de bombom
AM1: Biscoito recheado, Biscoito wafer, Biscoito maisena, Biscoito de polvilho
AM1: Rabanada, Pão doce, Rocambole, Rosca de coco
AM1: Salada de frutas, Fondue de chocolate, Morango com leite condensado
` },

  salgados: { nome: "Comidas e lanches", texto: `
BR1: Coxinha, Risole, Bolinha de queijo, Quibe, Croquete
BR1: Pastel, Esfiha, Empada, Enroladinho de salsicha
BR1: Pão de queijo, Broa de fubá, Biscoito de queijo, Pão de batata
BR1: Feijoada, Feijão tropeiro, Tutu de feijão, Baião de dois
BR1: Moqueca, Bobó de camarão, Vatapá, Peixe ensopado
BR1: Acarajé, Tapioca, Cuscuz, Crepe
BR1: Farofa, Pirão, Farinha de mandioca, Angu
BR1: Arroz carreteiro, Galinhada, Risoto, Arroz de forno
BR1: Picanha, Maminha, Fraldinha, Alcatra, Cupim
BR1: Mandioca frita, Batata frita, Polenta frita, Batata-doce frita
BR1: Queijo minas, Muçarela, Queijo coalho, Requeijão, Catupiry
BR1: Torresmo, Bacon, Pururuca
BR1: Pamonha, Milho cozido, Pipoca
BR1: Vinagrete, Salada de tomate, Salada de cebola
BR1: Pão francês, Pão de forma, Bisnaguinha, Baguete, Pão sovado
BR1: Rabada, Costela, Mocotó, Dobradinha, Carne de panela
BR1: Espetinho, Churrasco grego, Queijo no espeto
BR2: Escondidinho, Vaca atolada, Panqueca de carne, Bolo de carne
BR1: Marmita, Prato feito, Self-service, Rodízio
BR1: Frango com quiabo, Frango a passarinho, Frango xadrez
BR2: Leitão à pururuca, Lombo com tutu, Frango ao molho pardo
BR3: Barreado, Arroz de cuxá, Pato no tucupi, Tacacá
BR1: Carne de sol, Carne-seca, Paio, Paçoca de carne
BR3: Sarapatel, Buchada de bode, Xinxim de galinha, Caruru
BR1: Pão com salame, X-salada de trailer, Pão com linguiça, Pão com mortadela
BR1: Sanduíche de pernil, Pão com ovo, Pão na chapa
BR3: Ora-pro-nóbis, Taioba, Couve refogada, Jiló frito
BR1: Pastel de carne, Pastel de queijo, Pastel de palmito, Pastel de vento
BR1: Empadão, Torta de frango, Torta de sardinha, Quiche
BR1: Pão de alho, Pão de milho, Pão integral, Pão caseiro
BR1: Bolinho de bacalhau, Bolinho de arroz, Bolinho de aipim, Bolinho de feijoada
BR1: Pizza de calabresa, Pizza de muçarela, Pizza portuguesa, Pizza de frango
BR1: Tapioca de queijo, Tapioca de carne-seca, Tapioca de coco, Tapioca de frango
BR1: Feijão-carioca, Feijão-preto, Feijão-branco, Feijão-fradinho
BR1: Arroz branco, Arroz integral, Arroz à grega, Arroz com brócolis
BR1: Frango frito, Frango grelhado, Frango ensopado, Frango empanado
BR1: Carne assada, Carne de porco, Costelinha, Bisteca
BR1: Contrafilé, Filé-mignon, Patinho (carne), Acém
BR1: Linguiça toscana, Linguiça de frango, Linguiça apimentada, Salsichão
BR1: Espetinho de carne, Espetinho de frango, Espetinho de coração, Espetinho de camarão
BR1: Caldo de mandioca, Caldo de mocotó, Canjiquinha, Sopa de macarrão
BR1: Sopa de feijão, Sopa de abóbora, Sopa de ervilha, Sopa de cebola
BR1: Amendoim japonês, Amendoim torrado, Ovo de codorna, Batata chips
BR1: Torrada, Biscoito de água e sal, Biscoito de arroz, Salgadinho de milho
BR1: Macarrão à bolonhesa, Macarrão ao molho branco, Macarrão com salsicha, Macarrão com queijo
BR1: Salpicão, Salada de repolho, Salada de alface, Salada de beterraba
BR1: Peixe frito, Peixe assado, Isca de peixe, Caldo de peixe
BR1: Queijo prato, Queijo parmesão, Ricota, Queijo provolone, Queijo canastra
BR1: Pão com manteiga, Pão com requeijão, Pão com queijo, Pão com goiabada
BR1: X-burguer, X-bacon, X-egg, X-frango
BR1: Enroladinho de queijo, Hamburgão, Esfiha fechada, Pastel assado
BR1: Café da manhã, Almoço, Lanche da tarde, Jantar, Ceia
BR1: Fígado acebolado, Moela, Língua de boi, Bucho
BR1: Molho de tomate, Molho branco, Molho shoyu, Molho de alho, Molho rosé
BR2: Casquinha de siri, Camarão na moranga, Caldeirada, Camarão empanado
MU1: Pizza, Pizza de frigideira, Pão de pizza, Torta salgada
MU1: Lasanha, Nhoque, Macarronada, Macarrão de forno
MU1: Sushi, Temaki, Yakisoba, Rolinho primavera
MU1: Croissant, Crepe francês, Fondue de queijo, Ratatouille (prato)
MU2: Ravióli, Canelone, Risoto italiano, Polenta italiana
MU1: Burrito, Nachos, Quesadilla, Guacamole
MU2: Falafel, Homus, Kebab, Tabule
MU1: Fish and chips, Hot dog americano, Panqueca americana, Waffle
MU2: Ramen, Tempurá, Guioza, Missô
MU2: Empanada, Parrillada, Choripán, Ceviche
MU3: Chucrute, Joelho de porco, Salsichão alemão, Pretzel
AM1: Strogonoff, Picadinho, Carne moída, Frango com creme de milho
AM1: Hambúrguer, Cachorro-quente, Misto-quente, Bauru, X-tudo
AM1: Linguiça, Salsicha, Salame, Calabresa
AM1: Coração de galinha, Asinha de frango, Coxa de frango
AM1: Ovo frito, Omelete, Ovo cozido, Ovo mexido
AM1: Ketchup, Mostarda, Maionese, Barbecue, Molho de pimenta
AM1: Purê de batata, Batata assada, Salada de maionese, Batata palha
AM1: Sopa de legumes, Canja de galinha, Caldo verde, Caldo de feijão
AM1: Frango assado, Peru de Natal, Chester, Pernil
AM1: Bacalhau, Sardinha, Tilápia, Salmão, Atum
AM1: Camarão, Lagosta, Caranguejo, Siri
AM1: Manteiga, Margarina, Patê, Cream cheese
AM1: Presunto, Mortadela, Peito de peru, Salaminho
AM1: Miojo, Macarrão alho e óleo, Macarrão na manteiga
AM1: Bife à milanesa, Bife acebolado, Bife à parmegiana, Bife a cavalo
AM2: Amendoim, Castanha de caju, Castanha-do-pará, Pistache, Nozes
` },

  feira: { nome: "Frutas, verduras e temperos", texto: `
BR2: Maracujá, Cupuaçu, Graviola
BR1: Caju, Acerola, Pitanga, Seriguela
BR1: Abacaxi, Jaca, Fruta-do-conde, Jambo
BR1: Pepino, Abobrinha, Chuchu, Quiabo, Maxixe
BR1: Pimenta-do-reino, Pimenta malagueta, Colorau, Pimenta biquinho
BR3: Pequi, Buriti, Baru, Guariroba
BR3: Umbu, Mangaba, Cajá-manga
BR1: Açaí (fruta), Bacuri, Tucumã, Pupunha
BR1: Laranja-pera, Laranja-lima, Laranja-bahia, Laranja-da-terra
BR2: Manga espada, Manga rosa, Manga palmer, Manga tommy
BR1: Limão-cravo, Limão-siciliano, Limão-taiti
BR2: Pimenta dedo-de-moça, Pimenta-de-cheiro, Pimenta-cumari
BR1: Acelga, Almeirão, Chicória, Couve-manteiga
BR1: Vagem, Ervilha-torta, Milho verde
BR1: Ameixa, Nectarina, Nêspera, Figo
BR2: Jenipapo, Cajá, Tamarindo, Murici
BR1: Fubá, Farinha de trigo, Polvilho, Amido de milho, Farinha de rosca
BR1: Óleo de soja, Azeite, Vinagre, Azeite de dendê, Banha de porco
BR1: Açúcar cristal, Açúcar refinado, Açúcar de confeiteiro, Açúcar demerara
BR1: Alho em pó, Páprica, Açafrão, Cominho
BR1: Camomila, Erva-cidreira, Boldo, Poejo
BR1: Dúzia, Quilo, Litro
BR1: Caixote, Engradado, Saco de estopa, Cesta de palha
BR2: Semente de girassol, Linhaça, Chia, Gergelim
BR1: Cacho, Penca, Maço, Fatia
BR1: Casca, Caroço, Bagaço, Semente, Polpa
MU2: Kiwi, Pitaya, Carambola, Lichia
AM1: Laranja, Mexerica, Limão, Lima
AM1: Banana, Banana-da-terra, Banana-maçã, Banana-ouro
AM2: Manga, Mamão, Pêssego, Caqui
AM1: Melancia, Melão, Abóbora
AM1: Morango, Cereja, Amora
AM1: Uva, Jabuticaba, Azeitona
AM2: Maçã, Pera, Goiaba, Marmelo
AM1: Abacate, Coco, Cacau
AM1: Alface, Rúcula, Agrião, Couve, Espinafre, Repolho roxo
AM2: Cenoura, Beterraba, Rabanete, Nabo, Mandioquinha
AM2: Brócolis, Couve-flor, Repolho
AM1: Batata, Mandioca, Inhame, Batata-doce, Cará
AM1: Tomate, Pimentão, Berinjela, Jiló
AM1: Cebola, Alho, Cebolinha
AM1: Salsinha, Coentro, Manjericão, Hortelã, Erva-doce
AM1: Sal, Açúcar, Fermento, Bicarbonato, Adoçante
AM2: Canela, Cravo, Noz-moscada, Gengibre, Anis-estrelado
AM3: Orégano, Folha de louro, Alecrim, Tempero pronto
AM2: Feijão, Lentilha, Grão-de-bico, Ervilha, Soja
AM2: Arroz, Trigo, Aveia, Milho, Quinoa
AM1: Ameixa seca, Uva-passa, Damasco
AM3: Cogumelo, Palmito, Milho em lata, Ervilha em lata
` },

  bebidas: { nome: "Bebidas", texto: `
BR1: Coca-Cola, Guaraná, Fanta, Tubaína
BR1: Caipirinha, Batida, Quentão, Vinho quente
BR1: Chimarrão, Tereré, Chá mate, Chá de camomila
BR1: Cachaça, Vodca, Uísque, Rum, Tequila
BR1: Suco de caju, Suco de acerola, Suco de goiaba, Suco de manga
BR1: Chá de boldo, Chá de erva-cidreira, Chá de hortelã, Chá de gengibre
BR1: Caipifruta, Batida de coco, Licor de jenipapo, Catuaba
BR1: Litrão, Latão, Long neck
BR1: Vinho tinto, Vinho branco, Vinho de garrafão, Vinho rosé
BR1: Água mineral, Água filtrada, Água da torneira
BR1: Toddy, Nescau, Ovomaltine, Toddynho
BR1: Café amargo, Pingado, Café com açúcar, Café com adoçante
BR1: Copo americano, Copo de requeijão, Caneca de chope, Copo de shot
BR1: Leite integral, Leite desnatado, Leite de caixinha, Leite de saquinho
BR1: Coador de pano, Filtro de papel, Bule, Chaleira
MU2: Mojito, Margarita, Piña colada, Martini
AM1: Café, Chá, Cappuccino, Chocolate quente, Café com leite
AM2: Cerveja, Chope, Vinho, Champanhe, Sidra
AM2: Água de coco, Água com gás, Água tônica, Gatorade
AM1: Suco de laranja, Suco de uva, Suco de maracujá, Limonada, Suco de abacaxi
AM1: Vitamina de banana, Milk-shake, Achocolatado, Iogurte de beber
AM2: Energético, Refrigerante, Suco de caixinha, Suco em pó
AM1: Leite de vaca, Leite de coco, Leite de soja, Leite em pó
AM1: Café coado, Café expresso, Café solúvel, Café gelado
AM1: Canudo, Tampinha, Gelo, Guarda-chuvinha de drinque
` },

  animais: { nome: "Bichos", texto: `
BR1: Papagaio, Arara, Periquito, Calopsita, Maritaca
BR1: Tucano, Pica-pau, Beija-flor, Bem-te-vi
BR2: Bicho-preguiça, Tamanduá, Quati
BR2: Piranha, Pirarucu, Tucunaré, Bagre
BR2: Onça-pintada, Jaguatirica, Cachorro-do-mato
BR3: Paca, Cutia, Tatu-bola
BR3: Ararinha-azul, Tuiuiú, Harpia, Seriema
BR2: Sucuri, Jararaca, Cascavel (cobra), Jiboia
BR2: Sabiá, João-de-barro, Curió, Trinca-ferro
BR1: Galinha-d'angola, Galinha caipira, Garnisé, Pintinho
BR2: Anta, Queixada, Veado-campeiro, Ema
BR2: Ariranha, Lontra, Peixe-boi
BR2: Mico-estrela, Macaco-prego, Bugio, Macaco-aranha
BR2: Traíra, Lambari, Pacu, Tambaqui, Dourado (peixe)
BR1: Calango, Teiú, Jacaré-de-papo-amarelo
BR2: Cobra-coral, Cobra-cipó, Surucucu, Cobra-d'água
BR1: Gato preto, Gato siamês, Gato persa, Gato laranja
BR1: Vira-lata caramelo, Buldogue, Shih tzu, Yorkshire
BR1: Cigarra, Bicho-pau, Esperança (inseto), Barbeiro (inseto)
BR1: Abelha-rainha, Zangão, Mamangava, Abelha jataí
BR2: Quero-quero, Anu, Gralha-azul, Sanhaço
BR1: Galinheiro, Chiqueiro, Estábulo, Canil
BR1: Latido, Miado, Mugido, Relincho, Cacarejo
BR1: Rabo, Focinho, Pata, Crista, Chifre
BR1: Asa, Bico, Pena, Escama
MU1: Elefante, Rinoceronte, Hipopótamo
MU1: Girafa, Camelo, Avestruz
MU1: Urso, Panda, Coala, Urso-polar
MU1: Lobo, Raposa, Lobo-guará, Hiena
MU1: Pinguim, Foca, Leão-marinho, Morsa
MU1: Dinossauro, Dragão, Mamute
MU2: Canguru, Diabo-da-tasmânia, Ornitorrinco, Dingo
MU2: Chita, Hiena-malhada, Gnu, Suricato
MU2: Orangotango, Lêmure, Babuíno, Mandril
MU1: Tubarão-branco, Baleia-azul, Narval, Cachalote
MU1: Tiranossauro Rex, Velociraptor, Triceratops, Pterodátilo
MU1: Husky siberiano, Pastor alemão, Labrador, Golden retriever
AM1: Cachorro, Gato, Coelho, Hamster, Porquinho-da-índia
AM1: Leão, Tigre, Onça, Pantera, Leopardo
AM1: Cavalo, Burro, Zebra, Jumento, Mula, Pônei
AM1: Vaca, Boi, Búfalo, Bezerro, Touro
AM1: Galinha, Pato, Peru, Ganso, Galo, Codorna
AM1: Porco, Javali, Porco-espinho, Capivara, Leitão
AM1: Ovelha, Cabra, Bode, Lhama, Carneiro
AM1: Macaco, Gorila, Mico-leão-dourado, Chimpanzé, Sagui
AM2: Urubu, Gavião, Águia, Falcão, Condor
AM1: Coruja, Morcego, Corvo, Vaga-lume
AM1: Pombo, Pardal, Canário, Andorinha, Rolinha
AM1: Jacaré, Crocodilo, Lagarto, Iguana, Camaleão
AM2: Cobra, Minhoca, Lagartixa, Lesma, Sanguessuga
AM3: Sapo, Rã, Perereca, Girino
AM1: Tartaruga, Jabuti, Caracol, Tatu, Cágado
AM1: Tubarão, Baleia, Golfinho, Orca, Arraia
AM2: Polvo, Lula, Água-viva, Estrela-do-mar, Ouriço-do-mar
AM2: Abelha, Vespa, Marimbondo, Besouro
AM1: Formiga, Cupim (inseto), Saúva, Tanajura
AM2: Barata, Grilo, Gafanhoto, Louva-a-deus, Traça
AM1: Pernilongo, Mosca, Borrachudo, Mosquito da dengue
AM2: Borboleta, Mariposa, Libélula, Joaninha, Bicho-da-seda
AM2: Aranha, Escorpião, Centopeia, Carrapato, Lacraia
AM1: Rato, Gambá, Esquilo, Ratazana, Camundongo
AM1: Flamingo, Garça, Cisne, Pavão
AM1: Pulga, Piolho, Percevejo
AM1: Poodle, Pinscher, Vira-lata, Basset, Pitbull
AM1: Veado, Rena, Cabrito
AM3: Caranguejo-eremita, Lagostim, Peixe-palhaço, Cavalo-marinho
` },

  casa: { nome: "Coisas de casa", texto: `
BR1: Garrafa térmica, Jarra, Filtro de barro, Moringa
BR1: Esponja de louça, Palha de aço, Bucha vegetal, Escovão
BR1: Rede de varanda, Cadeira de fio, Banco de madeira, Espreguiçadeira
BR1: Fogão a lenha, Fogareiro, Forno a lenha, Fogão industrial
BR1: Panela de barro, Panela de ferro, Panela de pedra, Tacho de cobre
BR1: Cuscuzeira, Omeleteira, Pipoqueira, Sanduicheira
BR1: Forma de bolo, Forma de pudim, Assadeira, Forma de pizza
BR1: Escorredor de louça, Porta-talheres, Fruteira, Porta-temperos
BR1: Faca de pão, Faca de churrasco, Facão, Canivete
BR1: Bebedouro, Purificador de água, Garrafão
BR1: Açucareiro, Saleiro, Paliteiro, Manteigueira
BR1: Toalha de crochê, Caminho de mesa, Jogo americano, Descanso de panela
BR1: Inseticida, Raquete elétrica, Mosquiteiro, Repelente de tomada
BR1: Sabão de coco, Sabão em barra, Alvejante, Limpa-vidros
BR1: Rolo de macarrão, Pilão, Socador de alho, Moedor de carne
BR1: Azulejo, Porcelanato, Taco de madeira
BR1: Tijolo, Telha, Bloco de concreto, Viga
BR1: Cimento, Cal, Argamassa, Rejunte
BR1: Caixa-d'água, Cisterna, Poço, Hidrômetro
BR1: Cerca elétrica, Muro, Cerca de arame, Grade
BR1: Tanquinho, Centrífuga, Lava-louças
BR1: Quarto de casal, Quarto de visita, Quarto de bagunça, Despensa
BR1: Área de serviço, Copa, Corredor, Hall de entrada
BR1: Mesa de jantar, Mesa de bar, Mesa de computador
BR1: Trena, Nível de bolha, Colher de pedreiro, Prumo
BR1: Rolo de pintura, Pincel, Lixa, Espátula
BR1: Bucha de parede, Gancho, Arruela, Dobradiça
BR1: Fio elétrico, Disjuntor, Soquete, Plugue
BR1: Ventilador de teto, Ventilador de mesa, Ventilador de coluna
BR1: Cama de solteiro, Cama de casal, Cama box, Colchonete
BR1: Conta de luz, Conta de água, Conta de internet, Aluguel
BR1: Goteira, Infiltração, Mofo, Rachadura
AM1: Sofá, Poltrona, Puff, Cadeira de balanço, Sofá-cama
AM1: Cama, Rede, Colchão, Beliche, Berço
AM1: Mesa, Escrivaninha, Bancada, Balcão, Mesinha de centro
AM1: Cadeira, Banquinho, Banco de praça, Cadeira de praia, Cadeirão
AM1: Geladeira, Freezer, Frigobar, Isopor, Cervejeira
AM1: Fogão, Forno, Micro-ondas, Churrasqueira, Air fryer
AM1: Liquidificador, Batedeira, Cafeteira, Processador
AM1: Garfo, Faca, Colher, Colher de pau, Concha, Escumadeira
AM1: Prato, Tigela, Bandeja, Travessa, Pires
AM1: Copo, Xícara, Caneca, Taça, Cantil
AM1: Panela, Frigideira, Panela de pressão, Caldeirão, Leiteira
AM1: Vassoura, Rodo, Esfregão, Pá de lixo, Aspirador de pó, Mop
AM2: Detergente, Sabão em pó, Água sanitária, Amaciante, Desinfetante, Lustra-móveis
AM1: Travesseiro, Almofada, Bicho de pelúcia
AM1: Lençol, Cobertor, Edredom, Manta, Fronha
AM1: Toalha de banho, Toalha de mesa, Pano de prato, Pano de chão, Toalha de rosto
AM2: Cortina, Persiana, Toldo
AM1: Tapete, Capacho, Carpete, Tatame
AM1: Ventilador, Ar-condicionado, Leque, Aquecedor, Climatizador
AM1: Lâmpada, Vela, Lanterna, Abajur, Lustre, Luminária
AM1: Janela, Porta, Portão, Varanda, Basculante
AM1: Chuveiro, Banheira, Torneira, Mangueira, Ducha higiênica
AM1: Vaso sanitário, Pia, Bidê, Tanque, Penico
AM1: Sabonete, Xampu, Condicionador, Bucha de banho, Creme de barbear
AM1: Escova de dente, Fio dental, Pasta de dente, Enxaguante bucal, Palito de dente
AM1: Papel higiênico, Guardanapo, Papel toalha, Lenço de papel
AM1: Pente, Escova de cabelo, Secador, Chapinha, Babyliss
AM1: Espelho, Quadro, Porta-retrato, Moldura
AM1: Guarda-roupa, Cômoda, Criado-mudo, Baú, Sapateira
AM1: Ferro de passar, Tábua de passar, Máquina de lavar, Varal, Secadora de roupa
AM1: Pregador, Cabide, Prendedor de cabelo, Clipe
AM1: Chave, Cadeado, Fechadura, Maçaneta, Ferrolho
AM1: Campainha, Interfone, Olho mágico, Alarme
AM1: Relógio de parede, Despertador, Ampulheta, Cronômetro, Relógio de sol
AM1: Balde, Bacia, Regador, Lixeira, Cesto
AM3: Abridor de latas, Saca-rolhas, Quebra-nozes, Abridor de garrafa
AM2: Ralador, Descascador, Espremedor, Peneira
AM1: Tupperware, Pote, Marmiteira, Lancheira
AM1: Fósforo, Isqueiro, Maçarico
AM1: Escada, Elevador, Rampa, Escada rolante
AM1: Telhado, Laje, Teto, Forro, Calha
AM1: Sala, Quarto, Cozinha, Banheiro, Lavanderia
AM1: Quintal, Garagem, Jardim, Terraço
AM2: Tomada, Interruptor, Extensão, Fusível
AM1: Vaso de planta, Bonsai, Suculenta, Samambaia, Avenca
AM1: Controle remoto, Controle de videogame, Chave do carro
AM1: Durex, Fita crepe, Fita isolante, Cola
AM1: Martelo, Marreta, Machado, Alicate, Picareta
AM3: Prego, Parafuso, Tachinha, Alfinete
AM2: Chave de fenda, Furadeira, Chave inglesa, Serrote
AM2: Agulha, Linha, Botão, Zíper, Velcro
AM1: Colete salva-vidas, Boia, Touca de natação, Nadadeira, Snorkel
AM1: Rack, Estante, Prateleira, Armário de cozinha, Gaveta
` },

  roupas: { nome: "Roupas e acessórios", texto: `
BR1: Chinelo, Sandália, Crocs, Pantufa
BR1: Biquíni, Maiô, Canga, Saída de praia
BR1: Alpargata, Sapatênis, Papete, Botina, Coturno
BR1: Camisa xadrez, Camisa florida, Camisa listrada, Camisa jeans
BR1: Blusa de alcinha, Cropped, Tomara que caia, Top
BR2: Calça capri, Calça pantalona, Calça bailarina, Calça rasgada
BR1: Cueca, Calcinha, Sutiã
BR1: Vestido de festa, Vestido de verão, Vestido de renda, Vestido tubinho
BR1: Chapéu de cangaceiro, Chapéu de boiadeiro, Chapéu-panamá, Chapéu de praia
BR1: Fitinha do Bonfim, Pulseira de miçanga, Pulseira de couro
BR1: Bolsa de praia, Bolsa de mão, Bolsa térmica, Ecobag
BR1: Crochê, Tricô, Renda, Bordado, Fuxico
BR1: Jeans, Algodão, Couro, Lã, Seda
BR1: Estampa de oncinha, Estampa xadrez, Estampa floral, Estampa de bolinha
BR1: Base (maquiagem), Pó compacto, Delineador, Corretivo
BR1: Francesinha, Unha de gel, Unha decorada
BR1: Cabelo crespo, Cabelo raspado, Cabelo tingido, Cabelo comprido
BR1: Moicano, Black power, Topete, Mullet
BR1: Escova progressiva, Permanente, Luzes, Hidratação capilar
BR1: Gel de cabelo, Creme de pentear, Laquê, Óleo capilar
BR1: Grampo, Piranha (cabelo), Xuxinha, Bobe
BR1: Roupa de ginástica, Roupa de banho, Roupa social, Roupa de festa
BR1: Avental, Luva de borracha, Touca descartável
BR1: Body de bebê, Sapatinho de crochê, Babador, Touquinha
BR1: Bolso, Gola, Capuz, Manga comprida
AM1: Camiseta, Regata, Camisa social, Camisa polo, Camisa de time
AM1: Calça jeans, Legging, Moletom, Calça social, Calça cargo
AM1: Bermuda, Short, Saia, Sunga
AM1: Vestido, Macacão, Camisola, Jardineira, Quimono
AM1: Tênis, Chuteira, Sapato social, Bota, Mocassim
AM1: Salto alto, Sapatilha, Plataforma, Tamanco
AM1: Boné, Chapéu de palha, Gorro, Boina, Viseira, Bandana
AM2: Óculos de sol, Óculos de grau, Lente de contato, Óculos de natação
AM1: Brinco, Colar, Pulseira, Anel, Piercing, Tornozeleira
AM1: Relógio de pulso, Relógio digital, Relógio de bolso
AM1: Mochila, Bolsa, Pochete, Mala, Sacola, Necessaire
AM1: Carteira, Porta-moedas, Cofrinho, Porta-cartão
AM2: Cinto, Suspensório, Gravata, Gravata-borboleta, Fivela
AM2: Meia, Luva, Cachecol, Meia-calça
AM1: Casaco, Jaqueta, Paletó, Colete, Blusa de frio
AM1: Capa de chuva, Guarda-chuva, Bota de borracha, Poncho
AM1: Pijama, Roupão, Ceroula, Samba-canção
AM1: Batom, Gloss, Lápis de olho, Rímel, Blush, Sombra de olho
AM1: Esmalte, Acetona, Lixa de unha, Unha postiça
AM1: Perfume, Desodorante, Colônia, Talco, Óleo corporal
AM1: Tatuagem, Sarda, Pinta, Cicatriz
AM1: Cabelo cacheado, Cabelo liso, Trança, Rabo de cavalo, Coque
AM1: Barba, Bigode, Cavanhaque, Costeleta
AM2: Peruca, Mega hair, Tiara, Laço de cabelo
AM1: Uniforme, Fantasia, Terno, Jaleco, Beca
AM1: Protetor solar, Hidratante, Bronzeador, Repelente
` },

  lugares: { nome: "Lugares", texto: `
BR1: Shopping, Camelódromo, Galeria, Brechó
BR1: Fazenda, Sítio, Chácara, Haras
BR2: Floresta, Mangue, Cerrado, Caatinga
BR1: Barraca de pastel, Barraca de coco, Carrinho de pipoca, Carrinho de cachorro-quente
BR1: Lan house, Locadora, Fliperama, Banca de jornal
BR1: Loja de utilidades, Bazar, Papelaria, Loja de brinquedos
BR1: Sacolão, Quitanda, Mercearia
BR1: Sapataria, Loja de roupa, Joalheria, Ótica
BR1: Sorveteria, Doceria, Loja de chocolate, Casa de açaí
BR1: Pastelaria, Hamburgueria, Temakeria, Creperia
BR1: Praça de alimentação, Food truck, Quiosque, Barraquinha
BR1: Ponto de ônibus, Ponto de táxi, Estação de metrô, Terminal de ônibus
BR1: Favela, Condomínio, Conjunto habitacional, Vila
BR1: Centro da cidade, Zona rural, Periferia, Distrito
BR1: Rua, Praça, Esquina, Calçada, Calçadão
BR1: Salão paroquial, Igreja evangélica, Terreiro, Centro espírita
BR1: Campinho, Campo de várzea, Quadra de areia, Campo society
BR1: Clube, Pesque-pague, Sede campestre
BR1: Toboágua, Piscina natural, Piscina infantil, Sauna
BR1: Córrego, Nascente, Bica
BR1: Roça, Horta, Pomar, Canavial, Cafezal
BR1: Rancho, Casa de praia, Casa de campo, Chalé, Cabana
BR1: Barraco, Palafita, Casa de pau a pique, Oca
BR1: Quartel, Posto policial, Presídio, Corpo de bombeiros
BR1: UPA, Maternidade, Santa Casa, Hemocentro
BR1: Berçário, Jardim de infância, Escola técnica, Universidade federal
BR1: Vidraçaria, Marcenaria, Serralheria, Gráfica
BR1: Fábrica, Armazém, Frigorífico
BR2: Garimpo, Pedreira, Olaria, Carvoaria
BR1: Lixão, Ferro-velho, Aterro sanitário, Cooperativa de reciclagem
BR1: Estacionamento, Pátio, Guarita, Portaria
BR1: Salão de festas, Buffet infantil, Centro de convenções
BR1: Orla, Píer, Cais, Marina
MU1: Castelo, Palácio, Mansão, Torre
MU1: Deserto, Dunas, Polo Norte, Safári
AM1: Praia, Piscina, Cachoeira, Lagoa, Rio
AM1: Supermercado, Feira livre, Padaria, Mercadinho, Açougue, Hortifrúti
AM1: Escola, Faculdade, Creche, Cursinho, Autoescola
AM1: Hospital, Posto de saúde, Farmácia, Laboratório, Clínica
AM1: Igreja, Capela, Catedral, Mosteiro
AM1: Cinema, Teatro, Circo, Casa de shows, Auditório
AM1: Parque de diversões, Parque aquático, Pracinha, Mirante
AM1: Restaurante, Lanchonete, Pizzaria, Churrascaria, Bar, Cafeteria
AM1: Hotel, Pousada, Motel, Camping, Albergue, Resort
AM1: Aeroporto, Rodoviária, Estação de trem, Porto, Heliporto
AM1: Zoológico, Aquário, Pet shop, Fazendinha, Borboletário
AM2: Museu, Biblioteca, Livraria, Galeria de arte, Planetário
AM1: Academia, Quadra, Pista de caminhada, Ciclovia
AM1: Banco, Lotérica, Caixa eletrônico, Correios
AM1: Cemitério, Velório, Funerária
AM1: Salão de beleza, Barbearia, Manicure, Spa
AM1: Casa, Apartamento, Kitnet, Pensão, Sobrado
AM1: Estádio, Ginásio, Pista de corrida, Arena de rodeio
AM2: Montanha, Vulcão, Morro, Serra
AM1: Ilha, Península, Arquipélago
AM1: Posto de gasolina, Borracharia, Oficina mecânica, Lava-jato
AM1: Delegacia, Fórum, Prefeitura, Cartório
AM2: Ponte, Viaduto, Túnel, Passarela, Pinguela
AM1: Balada, Pub, Karaokê, Boteco
AM1: Escritório, Sala de reunião, Consultório
AM2: Caverna, Mina, Porão, Abismo
AM1: Sala de espera, Guichê, Recepção
` },

  brasil: { nome: "Coisas do Brasil", texto: `
BR1: Amazônia, Mata Atlântica, Pampa
BR1: Saci-pererê, Curupira, Caipora, Boitatá
BR2: Iara, Boto-cor-de-rosa, Cuca, Mula sem cabeça
BR1: Lobisomem, Vampiro, Bicho-papão, Homem do saco
BR1: Carnaval, Festa junina, Réveillon, Rock in Rio
BR1: Samba, Pagode, Forró, Sertanejo, Axé
BR1: Funk, Rap, Trap, Piseiro
BR1: Capoeira, Frevo, Maracatu, Bumba meu boi
BR2: Berimbau, Pandeiro, Cuíca, Atabaque
BR1: Escola de samba, Bloco de rua, Trio elétrico, Micareta
BR1: Fusca, Kombi, Opala, Brasília (carro), Chevette
BR1: Havaianas, Rasteirinha, Sandália de couro
BR1: Mineiro, Baiano, Carioca, Gaúcho, Paulista
BR1: Malandragem, Gambiarra, Improviso
BR2: Real, Cruzeiro
BR1: Pix, Boleto, Cheque, Cartão de crédito
BR1: CPF, RG, CNH, Título de eleitor
BR1: SUS, Detran, Receita Federal
BR1: Jogo do bicho, Mega-Sena, Raspadinha da sorte, Bingo, Rifa
BR2: Sertão, Agreste, Litoral, Interior
BR2: Rio São Francisco, Rio Amazonas, Rio Tietê, Rio Doce
BR2: Festival de Parintins, Oktoberfest de Blumenau, Festa do Peão de Barretos, São João de Caruaru
BR3: Galo da Madrugada, Bloco das Carmelitas, Cordão da Bola Preta, Então Brilha
BR2: Curral, Casa de farinha, Alambique, Monjolo
BR2: Vestido de chita, Chapéu de couro, Bombacha, Abadá
BR1: Bolsa Família, FGTS, INSS, Seguro-desemprego
BR1: Quermesse, Gafieira, Roda de samba, Pelada
BR1: Arraial, Baile funk, Vaquejada
BR1: Capa de botijão, Pinguim de geladeira, Galo do tempo
BR2: Usina de Itaipu, Rodovia Transamazônica, Ponte Rio-Niterói
BR2: Mãe Menininha, Preto velho, Benzedeira, Pai de santo
BR2: Nossa Senhora Aparecida, São Benedito, Santo Antônio
BR3: Negrinho do Pastoreio, Vitória-régia (lenda), Cobra Grande, Mapinguari
BR1: Uai, Oxente, Bah, Eita
BR1: Rolê, Resenha, Farra, Saideira
BR1: Cafona, Chique, Descolado
BR1: Pão-duro, Mão-aberta, Folgado, Enrolado
BR1: Puxa-saco, Dedo-duro, Fofoqueiro, Metido
BR1: Carro de som, Carro do ovo, Caminhão do gás, Carro da pamonha
BR1: Sanfoneiro, Violeiro, Repentista, Seresteiro
BR1: Passista, Porta-bandeira, Mestre-sala, Rainha de bateria
BR1: Carro alegórico, Samba-enredo, Abre-alas, Comissão de frente
BR1: Confete de carnaval, Serpentina, Spray de espuma, Glitter
BR2: Marchinha, Samba de roda, Pagode baiano, Partido alto
BR2: Festa do Divino, Folia de Reis, Congado, Cavalhada
BR1: Iemanjá, Oxum, Ogum, Iansã
BR1: Romaria, Procissão, Novena, Missa
BR1: Loira do banheiro, Chupa-cabra, Mulher de branco
BR1: Baiana do acarajé, Pipoqueiro, Sorveteiro, Vendedor de coco
BR2: Cangaceiro, Tropeiro, Bandeirante, Seringueiro, Garimpeiro
BR1: Caipira, Caiçara, Ribeirinho, Quilombola
BR1: Capixaba, Catarinense, Paranaense, Goiano
BR1: Pernambucano, Cearense, Maranhense, Paraibano
BR1: Norte, Nordeste, Sudeste, Sul, Centro-Oeste
BR1: Carteira de trabalho, Certidão de nascimento, Cartão do SUS, Comprovante de residência
BR1: Cartão de débito, Carnê, Fiado, Dinheiro vivo
BR1: Vaquinha, Consórcio, Empréstimo, Financiamento
BR1: Nota de dois reais, Nota de cinquenta reais, Nota de cem reais, Moeda de um real
BR1: Imposto de Renda, IPTU, Taxa de lixo
BR1: Vale-gás, Auxílio emergencial, Cesta básica, Farmácia Popular
BR1: Quina, Lotofácil, Tele Sena, Lotomania
BR1: Rodeio, Prova do laço, Exposição agropecuária
BR1: Cuia, Bomba de chimarrão, Erva-mate
BR2: Cordel, Repente, Causo, Embolada
BR2: Catira, Fandango, Carimbó, Xaxado, Ciranda
BR1: Surdo (tambor), Tamborim, Zabumba, Caxixi
BR1: Boneco de Olinda, Carranca, Namoradeira de janela, Boneca de pano
BR2: Vaso de barro, Renda de bilro, Escultura de madeira, Balaio
BR1: Simpatia, Reza, Mandinga, Banho de ervas
` },

  festas: { nome: "Festas e datas", texto: `
BR1: Churrasco, Luau, Piquenique, Coquetel
BR1: Balão de festa, Bexiga d'água, Balão junino, Balão de gás hélio
BR1: Quadrilha, Pau de sebo, Correio elegante, Barraca do beijo
BR1: Dia do Professor, Dia da Mulher, Dia do Trabalhador, Dia da Árvore
BR1: Quarta-feira de Cinzas, Sexta-feira Santa, Sábado de Aleluia, Finados
BR1: Festa do pijama, Festa à fantasia, Festa na piscina, Baile de debutante
BR1: Mesa de doces, Mesa de frios, Bolo de casamento, Barca de sushi
BR1: Camarote, Pista, Área VIP, Arquibancada
BR1: Comanda, Couvert, Gorjeta, Consumação
BR1: Crisma, Catequese, Encontro de casais
BR1: Festa do milho, Festa da uva, Festa do morango
BR1: Casamento no civil, Casamento na igreja, Casamento na praia
BR1: Convidado, Penetra, Anfitrião, Aniversariante
BR1: Fantasia de pirata, Fantasia de bruxa, Fantasia de palhaço
MU1: Papai Noel, Coelhinho da Páscoa, Fada do Dente, Rei Mago
MU1: Halloween, Sexta-feira 13, Baile de máscaras
MU2: Dia de Ação de Graças, Dia de São Patrício, Dia dos Mortos no México, Ano-Novo Chinês
MU3: Oktoberfest de Munique, Carnaval de Veneza, La Tomatina, Corrida de touros de Pamplona
AM1: Natal, Ano-Novo, Páscoa, Amigo secreto
AM1: Dia das Mães, Dia dos Pais, Dia das Crianças, Dia dos Avós
AM1: Dia dos Namorados, Bodas de prata, Lua de mel
AM1: Casamento, Noivado, Bodas de ouro, Chá de panela
AM1: Aniversário, Festa surpresa, Festa de 15 anos, Formatura
AM1: Chá de bebê, Chá revelação, Batizado, Primeira comunhão
AM1: Árvore de Natal, Presépio, Pisca-pisca, Guirlanda
AM1: Fogos de artifício, Bombinha, Rojão, Traque
AM1: Vela de aniversário, Bolo de aniversário, Chapéu de festa, Língua de sogra
AM1: Presente, Cartão-presente, Lembrancinha, Cesta de Natal
AM1: Convite, Pulseirinha, Ingresso
AM1: Buquê, Aliança, Véu, Vestido de noiva
AM1: Padrinho, Madrinha, Daminha, Pajem
AM1: Noivo, Noiva, Celebrante
AM1: DJ, Conjunto musical, Caixinha de som, Vitrola
AM1: Discurso, Brinde, Aplauso, Homenagem
` },

  familia: { nome: "Família e pessoas", texto: `
BR1: Bisavô, Tio-avô, Tataravô
BR1: Sobrinho, Afilhado, Neto, Enteado
BR1: Casado, Solteiro, Viúvo, Divorciado
BR1: Amigo de infância, Colega de sala, Colega de quarto
BR1: Valentão, Nerd, Tímido, Popular
BR1: Playboy, Patricinha, Roqueiro, Funkeiro, Hippie
BR1: Torcedor, Jogador, Técnico, Comentarista
BR1: Preguiçoso, Bagunceiro, Comilão, Dorminhoco
BR1: Engraçado, Simpático, Carinhoso, Educado
BR1: Chorão, Dengoso, Birrento, Mimado
BR1: Idoso, Jovem, Adulto
BR1: Filha, Irmã, Prima, Neta
AM1: Mãe, Avó, Madrasta, Comadre, Tia
AM1: Pai, Avô, Padrasto, Tio
AM1: Sogra, Sogro, Cunhado, Genro, Nora
AM1: Irmão, Primo, Melhor amigo, Vizinho, Meio-irmão
AM1: Filho único, Caçula, Irmão mais velho, Filho do meio
AM1: Bebê, Criança, Adolescente, Recém-nascido
AM1: Gêmeos, Trigêmeos, Sósia, Clone
AM1: Namorado, Ficante, Marido, Pretendente
AM1: Ex-namorado, Amor platônico, Admirador secreto
AM2: Babá, Merendeira, Empregada doméstica, Cuidadora
AM1: Colega de trabalho, Chefe, Estagiário, Cliente
AM1: Líder de grupo, Capitão de time, Síndico, Presidente
AM1: Apelido, Sobrenome, Nome composto, Assinatura
` },

  profissoes: { nome: "Profissões", texto: `
BR1: Motoboy, Carteiro, Entregador de pizza, Entregador de gás
BR1: Vendedor, Camelô, Caixa de supermercado, Corretor de imóveis
BR1: Feirante, Açougueiro, Peixeiro, Verdureiro
BR1: Frentista, Borracheiro, Mecânico, Flanelinha
BR1: Cobrador, Maquinista, Fiscal de ônibus
BR1: Agente de saúde, Técnico de enfermagem, Socorrista, Parteira
BR1: Fisioterapeuta, Nutricionista, Fonoaudiólogo, Dermatologista
BR1: Cardiologista, Ortopedista, Oftalmologista, Ginecologista
BR1: Recepcionista, Secretária, Telefonista, Operador de telemarketing
BR1: Contador, Bancário, Gerente, Auditor
BR1: Depiladora, Esteticista, Massagista
BR1: Estoquista, Repositor, Empacotador, Operador de caixa
BR1: Doceira, Boleira, Salgadeira
BR1: Camareira, Lavadeira, Passadeira, Copeira
BR1: Sapateiro, Relojoeiro, Ourives, Amolador de facas
BR1: Boiadeiro, Peão, Lavrador, Tratorista
BR1: Vidraceiro, Soldador, Gesseiro, Azulejista
BR1: Montador de móveis, Instalador de internet, Técnico de geladeira
BR1: Vendedor ambulante, Panfleteiro, Locutor de loja
BR1: Professor de inglês, Professor de matemática, Professor de música
BR1: Personal trainer, Professor de dança, Árbitro
BR2: Carcereiro, Escrivão, Oficial de justiça
BR1: Cabo, Sargento, Tenente, Capitão, Coronel
BR1: Office-boy, Auxiliar administrativo, Jovem aprendiz
BR1: Bibliotecário, Inspetor de alunos, Cantineira
AM1: Médico, Enfermeiro, Dentista, Veterinário, Farmacêutico, Pediatra
AM1: Professor, Diretor de escola, Pedagogo, Monitor, Coordenador
AM1: Policial, Bombeiro, Segurança, Guarda de trânsito, Soldado, Vigia
AM1: Advogado, Juiz, Promotor, Delegado
AM1: Pedreiro, Pintor de parede, Encanador, Eletricista, Marceneiro, Serralheiro
AM1: Motorista de ônibus, Taxista, Motorista de aplicativo, Caminhoneiro
AM1: Cozinheiro, Padeiro, Confeiteiro, Churrasqueiro, Pizzaiolo
AM1: Garçom, Barman, Atendente, Balconista
AM1: Cabeleireiro, Barbeiro, Maquiador, Tatuador
AM1: Cantor, Ator, Dançarino, Humorista, Compositor
AM1: Jornalista, Fotógrafo, Radialista, Apresentador de TV, Repórter
AM1: Youtuber, Blogueira, Influenciador, Tiktoker
AM2: Programador, Hacker, Técnico de informática, Analista de sistemas
AM3: Engenheiro, Arquiteto, Mestre de obras, Decorador
AM1: Piloto de avião, Comissário de bordo, Astronauta, Controlador de voo
AM2: Agricultor, Vaqueiro, Pescador, Jardineiro, Apicultor
AM2: Psicólogo, Terapeuta, Coach, Psiquiatra
AM1: Gari, Faxineiro, Zelador, Porteiro
AM1: Palhaço, Mágico, Malabarista, Trapezista
AM1: Detetive, Espião, Investigador, Perito, Agente secreto
AM1: Costureira, Estilista, Alfaiate, Modelo
AM1: Pintor de quadros, Escultor, Desenhista, Grafiteiro
AM2: Bispo, Pastor, Freira, Papa
AM1: Prefeito, Vereador, Governador, Deputado
AM3: Cientista, Astrônomo, Biólogo, Químico
AM1: Salva-vidas, Professor de natação, Surfista, Mergulhador
` },

  esportes: { nome: "Esportes", texto: `
BR1: Cruzeiro (time), Atlético Mineiro, América Mineiro
BR1: Flamengo, Corinthians, Vasco, Palmeiras
BR1: Rachão, Golzinho, Altinha, Bobinho
BR1: Drible, Caneta (drible), Carretilha, Pedalada
BR1: Gol olímpico, Gol de letra, Gol de canela
BR1: Tiro de meta, Arremesso lateral, Cabeceio, Cruzamento
BR1: Centroavante, Ponta-direita, Volante (futebol), Meia (futebol)
BR1: Primeiro tempo, Segundo tempo, Prorrogação, Acréscimo
BR1: Goleada, Virada, Empate, Derrota
BR1: Vaia, Olé, Grito de gol, Foguetório
BR1: Trave, Banco de reservas, Vestiário
BR1: Caneleira, Meião, Luva de goleiro, Colete de treino
BR1: Capoeirista, Lutador, Judoca, Boxeador
BR1: Clássico, Final, Semifinal, Amistoso
BR1: Bolão, Cartola FC, Álbum da Copa
BR1: Saque, Cortada, Bloqueio, Manchete
BR2: Cesta de três, Enterrada, Lance livre, Rebote
BR2: Supino, Leg press, Rosca direta, Remada
BR1: Whey protein, Creatina, Barrinha de cereal
BR2: Beach tennis, Stand up paddle, Kitesurfe, Windsurfe
BR1: Faixa branca, Faixa preta, Faixa azul, Faixa amarela
BR1: Cavalgada, Hipismo, Corrida de cavalos
MU1: Judô, Karatê, Jiu-jitsu, Taekwondo
MU2: Golfe, Beisebol, Hóquei no gelo
MU1: Copa do Mundo, Olimpíadas, Libertadores, Brasileirão
MU1: Fórmula 1, Kart, Rali, Arrancada
AM1: Futebol, Futsal, Futebol de areia, Futebol americano, Futevôlei
AM1: Vôlei, Basquete, Handebol, Vôlei de praia
AM2: Tênis (esporte), Pingue-pongue, Squash, Frescobol
AM1: Natação, Hidroginástica, Nado sincronizado, Polo aquático
AM1: Boxe, MMA, Muay thai, Luta livre
AM1: Corrida, Caminhada, Maratona, Marcha atlética, Revezamento
AM1: Skate, Patins, Patinete, Longboard
AM1: Surfe, Caiaque, Esqui, Bodyboard
AM1: Ciclismo, Motocross, Bicicross, Triatlo
AM1: Musculação, Crossfit, Zumba, Aeróbica
AM1: Ioga, Pilates, Meditação, Alongamento
AM3: Ginástica artística, Balé, Ginástica rítmica, Trampolim
AM2: Paraquedas, Asa-delta, Parapente, Bungee jump
AM3: Escalada, Rapel, Trilha, Tirolesa
AM1: Sinuca, Boliche, Bocha, Totó
AM1: Goleiro, Atacante, Zagueiro, Lateral
AM1: Juiz de futebol, Bandeirinha, VAR, Gandula
AM1: Pênalti, Falta, Escanteio, Impedimento
AM1: Gol de bicicleta, Gol de cabeça, Gol contra, Gol de falta
AM1: Cartão amarelo, Cartão vermelho, Apito
AM1: Medalha, Troféu, Cinturão, Pódio
AM1: Torcida organizada, Líder de torcida, Mascote, Hino do time
AM2: Barra fixa, Flexão, Abdominal, Agachamento, Prancha
AM1: Peso de academia, Esteira, Bicicleta ergométrica, Corda de pular
AM1: Pescaria, Caça ao tesouro, Acampamento
AM1: Bola de futebol, Bola de vôlei, Bola de basquete, Peteca
` },

  brincadeiras: { nome: "Jogos e brincadeiras", texto: `
BR1: Pega-pega, Esconde-esconde, Polícia e ladrão, Pique-bandeira
BR1: Queimada, Taco, Barra-manteiga
BR1: Amarelinha, Pular corda, Elástico, Pula-sela
BR1: Pião, Ioiô, Bolinha de gude, Bilboquê
BR1: Truco, Buraco, Pôquer, Paciência, Pife
BR1: Par ou ímpar, Cara ou coroa, Jokenpô, Zerinho ou um
BR1: Cabra-cega, Gato mia, Rabo do burro
BR1: Cabo de guerra, Corrida de saco, Ovo na colher, Dança da laranja
BR1: Adoleta, Escravos de Jó, Pirulito que bate bate
BR1: Carrinho de brinquedo, Caminhão de madeira, Trenzinho, Cavalo de pau
BR1: Panelinha, Fogãozinho, Maletinha de médico
BR1: Pistola d'água, Estilingue, Espoleta
BR1: Pega-varetas, Resta um, Cai não cai, Pula Pirata, Cara a Cara
BR1: Aquaplay, Genius, Pogobol, Lousa mágica
BR2: Sueca, Escopa, Vinte e um
BR1: Copas (naipe), Espadas (naipe), Ouros (naipe), Paus (naipe)
BR1: Adivinhação, Trava-língua, Enigma, Rima
BR1: Elefantinho colorido, Mãe da rua, Coelhinho sai da toca, Chicotinho queimado
BR1: Rabiola, Cerol, Carretel
BR1: Tiro ao alvo, Jogo de argola, Boca do palhaço, Jogo de dardos
BR1: Videogame, Jogo de tabuleiro, Jogo de cartas, Jogo de celular
BR1: Cambalhota, Estrelinha, Parada de mão
MU1: Lego, Quebra-cabeça, Cubo mágico, Pinos mágicos
MU1: Super Mario, Sonic, Pac-Man, Donkey Kong
MU1: Minecraft, Roblox, Fortnite, Free Fire
MU1: FIFA, PES, Brasfoot, Futebol de botão
MU1: PlayStation, Xbox, Nintendo, Mega Drive
MU1: Candy Crush, Tetris, Campo minado, Jogo da cobrinha
MU1: Tamagotchi, Furby, Pokémon, Digimon
MU2: Zelda, Mega Man, Street Fighter, Mortal Kombat
MU1: GTA, Call of Duty, Counter-Strike, Resident Evil, God of War
MU2: League of Legends, Valorant, Dota, Overwatch
MU2: Guitar Hero, Just Dance, Rock Band, Wii Sports
MU1: Among Us, Fall Guys, Brawl Stars, Clash Royale
AM1: Pipa, Aviãozinho de papel, Bolha de sabão, Cata-vento
AM1: Boneca, Ursinho, Boneco de ação, Fantoche, Casinha de boneca
AM2: Carrinho de controle remoto, Autorama, Carrinho de rolimã, Ferrorama
AM1: Dominó, Baralho, Dama, Xadrez, Ludo
AM1: Uno, Jogo da memória, Mico, Rouba-monte
AM1: Banco Imobiliário, War, Jogo da Vida, Detetive (jogo)
AM1: Imagem e Ação, Stop, Forca, Mímica
AM2: Caça-palavras, Palavras cruzadas, Sudoku, Jogo dos sete erros
AM1: Verdade ou desafio, Eu nunca, Quem sou eu?
AM1: Batata quente, Dança das cadeiras, Estátua, Morto-vivo
AM1: Telefone sem fio, Passa anel, O mestre mandou
AM1: Escorregador, Balanço, Gangorra, Gira-gira
AM1: Pula-pula, Piscina de bolinhas, Castelo inflável, Tobogã
AM1: Montanha-russa, Roda-gigante, Barco viking, Kamikaze
AM1: Carrossel, Carrinho bate-bate, Trem fantasma, Xícara maluca
AM1: Massinha, Geleca, Argila, Slime
AM1: Castelo de areia, Boneco de neve, Barquinho de papel
AM1: Álbum de figurinhas, Bafo, Carta de Pokémon, Tazo
` },

  telas: { nome: "Filmes, séries e TV", texto: `
BR1: Mônica (Turma da Mônica), Cebolinha (Turma da Mônica), Cascão (Turma da Mônica), Magali (Turma da Mônica)
BR1: Menino Maluquinho, Chico Bento, Pedrinho do Sítio
BR1: Sítio do Picapau Amarelo, Castelo Rá-Tim-Bum, Cocoricó, TV Colosso
BR1: A Grande Família, Toma Lá Dá Cá, Vai que Cola, Escolinha do Professor Raimundo
BR1: Avenida Brasil, O Clone, Mulheres de Areia, Pantanal (novela)
BR1: Novela das nove, Minissérie, Malhação, Novela mexicana
BR1: Big Brother, A Fazenda, No Limite, MasterChef
BR1: Tropa de Elite, Cidade de Deus, Central do Brasil, Carandiru
BR1: O Auto da Compadecida, Lisbela e o Prisioneiro, Minha Mãe é uma Peça, Se Eu Fosse Você
BR1: Jornal Nacional, Fantástico, Globo Repórter, Domingão
BR1: Peppa Pig, Galinha Pintadinha, Mundo Bita, Patrulha Canina
BR2: Roque Santeiro, O Bem-Amado, Vale Tudo, Tieta
BR2: O Rei do Gado, Renascer, Terra Nostra, Esperança (novela)
BR2: Senhora do Destino, Laços de Família, Mulheres Apaixonadas, Por Amor
BR2: Caminho das Índias, América (novela), O Profeta, Alma Gêmea
BR2: Nazaré Tedesco, Carminha, Odete Roitman, Flora (A Favorita)
BR1: Chiquititas, Carrossel (novela), Cúmplices de um Resgate, Poliana
BR1: Casseta e Planeta, Zorra Total, TV Pirata, Pânico na TV
BR1: Programa Silvio Santos, Domingo Legal, Domingão do Faustão, Viva o Gordo
BR1: Xou da Xuxa, TV Globinho, Bom Dia e Cia, TV Xuxa
BR1: Porta da Esperança, Show do Milhão, Topa Tudo por Dinheiro, Roda a Roda
BR1: Casos de Família, Linha Direta, Você Decide, Globo Rural
BR1: De Pernas pro Ar, Até que a Sorte nos Separe, Loucas pra Casar, Meu Passado me Condena
BR2: Ainda Estou Aqui, Bacurau, O Pagador de Promessas, Que Horas Ela Volta
BR2: Turma do Pererê, Turma do Didi, Turma da Mônica Jovem
BR1: Agostinho Carrara, Lineu, Dona Nenê, Bebel (A Grande Família)
BR2: Capitão Nascimento, Zé Pequeno, Bené (Cidade de Deus), Buscapé
BR1: Novela das seis, Novela das sete, Novela bíblica, Novela infantil
BR1: Programa de auditório, Programa de culinária, Programa policial, Programa de fofoca
BR1: Telejornal, Previsão do tempo, Plantão da Globo, Debate
BR1: Comercial, Vinheta, Trailer
BR1: Reality show, Documentário, Talk show
BR1: Vilão, Mocinha, Galã, Figurante
BR1: Cenário, Figurino, Roteiro, Dublagem
BR1: Paredão, Líder do BBB, Anjo do BBB, Prova de resistência
BR1: TV de tubo, Smart TV, TV a cabo, Antena parabólica
BR2: Globoplay, Telecine, Multishow, GNT
BR2: TV Cultura, RedeTV!, TV Gazeta, TV Aparecida
MU1: Homem-Aranha, Batman, Super-Homem, Homem de Ferro
MU1: Mulher-Maravilha, Viúva Negra, Mulher-Gato, Capitã Marvel
MU1: Hulk (super-herói), Thor (super-herói), Capitão América, Shrek
MU1: Coringa, Pinguim (vilão), Thanos, Darth Vader
MU1: Harry Potter, O Senhor dos Anéis, As Crônicas de Nárnia, Percy Jackson
MU1: Star Wars, Jornada nas Estrelas, Guardiões da Galáxia, Avatar (filme)
MU1: Cinderela, Branca de Neve, Bela Adormecida, Rapunzel (princesa)
MU1: Frozen (filme), Moana (filme), Valente (filme), Encanto (filme)
MU1: O Rei Leão, Tarzan, Mogli, Madagascar
MU1: Toy Story, Carros (filme), Monstros S.A., Procurando Nemo
MU1: Chaves, Chapolin, Os Trapalhões, Sai de Baixo
MU1: Seu Madruga, Seu Barriga, Quico (do Chaves), Professor Girafales
MU1: Titanic (filme), Náufrago (filme), Piratas do Caribe, Tubarão (filme)
MU1: Velozes e Furiosos, Missão Impossível, 007, Máquina Mortífera
MU1: Os Simpsons, Os Flintstones, Família Dinossauro, Os Jetsons
MU1: Bob Esponja, Pica-Pau (desenho), Tom e Jerry, Scooby-Doo
MU1: Mickey, Pernalonga, Pato Donald, Pateta
MU1: Dragon Ball, Naruto, Cavaleiros do Zodíaco, One Piece
MU2: Friends (série), Todo Mundo Odeia o Chris, Um Maluco no Pedaço, Eu a Patroa e as Crianças
MU2: Game of Thrones, Vikings (série), The Walking Dead
MU1: Stranger Things, La Casa de Papel, Round 6, Wandinha
MU1: Netflix, YouTube, TV aberta, Prime Video
MU1: Filme de terror, Filme de suspense, Filme de guerra, Filme de ação
MU1: Comédia romântica, Drama (filme), Musical, Desenho animado
MU1: Chucky, Annabelle, Freddy Krueger, Jason (Sexta-Feira 13)
MU1: Sherlock Holmes, Indiana Jones, James Bond, Zorro
MU1: Pinóquio, Peter Pan, Aladdin, Pequeno Príncipe
MU1: Chapeuzinho Vermelho, Os Três Porquinhos, João e Maria, Cachinhos Dourados
MU2: Wolverine, Professor Xavier, Magneto, Ciclope (X-Men)
MU2: Homem-Formiga, Doutor Estranho, Pantera Negra, Gavião Arqueiro
MU2: Flash (super-herói), Aquaman, Lanterna Verde, Ciborgue, Shazam
MU2: Arlequina, Hera Venenosa, Duas-Caras, Charada (vilão)
MU2: Duende Verde, Venom, Doutor Octopus, Homem-Areia
MU2: Hermione Granger, Rony Weasley, Alvo Dumbledore, Severo Snape
MU3: Frodo, Gandalf, Gollum, Legolas, Aragorn
MU2: Luke Skywalker, Han Solo, Princesa Leia, Mestre Yoda
MU1: Buzz Lightyear, Woody (Toy Story), Sulley, Mike Wazowski
MU2: Relâmpago McQueen, Tom Mate, Nemo, Dory
MU1: Simba, Mufasa, Timão, Pumba
MU1: A Bela e a Fera, A Pequena Sereia, Mulan, Pocahontas (desenho)
MU2: Malévola, Cruella de Vil, Úrsula, Jafar, Rainha Má
MU1: Bambi, Dumbo, 101 Dálmatas, A Dama e o Vagabundo
MU1: Shrek (filme), Kung Fu Panda, A Era do Gelo, Meu Malvado Favorito
MU2: Divertida Mente, Up Altas Aventuras, Ratatouille, WALL-E, Viva A Vida é uma Festa
MU1: Jurassic Park, Godzilla, King Kong, Alien (filme)
MU2: De Volta para o Futuro, E.T. O Extraterrestre, Os Goonies, Os Caça-Fantasmas
MU1: Matrix, Exterminador do Futuro, Blade Runner, Robocop, Interestelar
MU1: Rocky Balboa, Rambo, Duro de Matar, Karatê Kid
MU3: O Poderoso Chefão, Scarface, Os Bons Companheiros, Pulp Fiction
MU2: Ghost Do Outro Lado da Vida, Uma Linda Mulher, Dirty Dancing, Diário de uma Paixão
MU2: Gladiador (filme), Troia (filme), 300 (filme), Coração Valente
MU2: Forrest Gump, À Espera de um Milagre, Um Sonho de Liberdade, O Resgate do Soldado Ryan
MU2: O Exorcista, O Iluminado, Psicose, It A Coisa
MU1: Pânico (filme), Jogos Mortais, O Chamado, O Grito (filme), Atividade Paranormal
MU1: Esqueceram de Mim, O Grinch, O Expresso Polar, Um Duende em Nova York
MU1: As Branquelas, Gente Grande, Se Beber Não Case, Click
MU2: O Máskara, Ace Ventura, Debi e Loide, Todo Poderoso
MU2: Breaking Bad, Peaky Blinders, Narcos, Prison Break
MU2: Grey's Anatomy, House, The Good Doctor, ER Plantão Médico
MU2: Dois Homens e Meio, Eu a Patroa e as Crianças (série), Três é Demais, A Feiticeira, Jeannie é um Gênio
MU2: Supernatural, The Vampire Diaries, Teen Wolf, Buffy
MU3: Pousando no Amor, Parasita, Oldboy
MU1: Rebelde, A Usurpadora, Maria do Bairro, Betty a Feia
MU2: Hannah Montana, Zack e Cody, iCarly, Kenan e Kel
MU2: Power Rangers, Jaspion, Changeman, Jiraya
MU1: Pikachu, Goku, Naruto Uzumaki, Seiya de Pégaso, Luffy
MU1: Patolino, Piu-Piu, Frajola, Papa-Léguas
MU1: Popeye, Zé Colmeia, Manda-Chuva, Pantera Cor-de-Rosa
MU1: Os Smurfs, Ursinhos Carinhosos, He-Man, ThunderCats
MU2: As Meninas Superpoderosas, O Laboratório de Dexter, Johnny Bravo, Coragem o Cão Covarde
MU2: Ben 10, Hora de Aventura, Phineas e Ferb, Kim Possible
MU1: Barney, Teletubbies, Vila Sésamo, Backyardigans, Dora a Aventureira
MU2: Oscar, Grammy, Emmy, Globo de Ouro
MU1: Homer Simpson, Bart Simpson, Peter Griffin, Fred Flintstone
MU2: Michael Myers, Pennywise, Ghostface, Leatherface
` },

  musica: { nome: "Música", texto: `
BR1: Bossa nova, MPB, Choro, Jazz
BR1: Atirei o Pau no Gato, Ciranda Cirandinha, O Sapo Não Lava o Pé, A Dona Aranha
BR1: Borboletinha, Marcha Soldado, Se Essa Rua Fosse Minha, Boi da Cara Preta
BR1: Sertanejo universitário, Moda de viola, Sofrência
BR1: Arrocha, Brega funk, Tecnobrega, Lambada
BR1: Evidências, Fio de Cabelo, Boate Azul, Pense em Mim
BR2: Garota de Ipanema, Aquarela do Brasil, Asa Branca, Trem das Onze
BR1: Refrão, Melodia, Estrofe, Ritmo
BR1: Rádio AM, Rádio FM, Podcast
BR1: Música romântica, Música gospel, Música eletrônica, Música infantil
BR1: Vocalista, Baterista, Guitarrista, Tecladista
MU1: Rock, Heavy metal, Punk, Reggae
MU2: Tango argentino, Flamenco, Dança do ventre, Balé clássico
MU3: Harpa celta, Gaita de foles, Castanholas, Cítara
MU2: K-pop, Reggaeton, Country, Hip hop
AM2: Violão, Guitarra, Cavaquinho, Viola caipira, Banjo
AM1: Piano, Teclado, Sanfona, Órgão
AM1: Bateria, Tambor, Bongô
AM2: Flauta, Saxofone, Trompete, Gaita, Clarinete, Trombone
AM3: Violino, Violoncelo, Harpa, Contrabaixo
AM2: Triângulo, Chocalho, Agogô, Reco-reco
AM1: Microfone, Caixa de som, Fone de ouvido, Megafone
AM1: Disco de vinil, Fita cassete, CD, Pen drive
AM1: Spotify, Rádio, MP3, Walkman
AM1: Show, Festival, Ensaio, Serenata
AM3: Coral, Banda, Orquestra, Fanfarra
AM1: Hino Nacional, Parabéns pra Você, Cantiga de roda, Música de ninar
AM3: Valsa, Tango, Bolero, Salsa (dança)
` },

  tecnologia: { nome: "Tecnologia", texto: `
BR1: Golpe do Pix, Boleto falso, Link falso, Perfil falso
BR1: Textão, Legenda, Hashtag, Bio
BR1: Internet discada, Fibra óptica, Internet a rádio, 4G
BR1: Modem, Roteador, Repetidor de Wi-Fi
BR1: Chip, Cartão de memória, HD externo
BR1: Recarga, Plano pós-pago, Plano controle
BR2: MSN, Fotolog, Skype, ICQ
BR1: Disquete, CD-ROM, Fita de videocassete, DVD
BR1: Gov.br, Meu INSS, e-Título, Carteira digital de trânsito
BR1: 99 (aplicativo), inDrive, BlaBlaCar
BR1: Toque de celular, Vibração, Modo avião, Modo silencioso
BR1: Maquininha de cartão, Caixa registradora, Leitor de código de barras
BR1: Videoaula, Tutorial, Unboxing, Vlog
BR1: Código de barras, QR Code, Código de rastreio, CEP
AM1: WhatsApp, Telegram, SMS, E-mail
AM1: Instagram, Facebook, TikTok, Orkut, Twitter
AM1: Celular, Tablet, Notebook, Computador, Relógio inteligente
AM1: Mouse, Teclado de computador, Joystick
AM1: Selfie, Foto 3x4, Retrato, Print
AM1: Figurinha de WhatsApp, Emoji, GIF, Meme
AM1: Áudio de WhatsApp, Ligação, Chamada de vídeo, Caixa postal
AM1: Wi-Fi, Bluetooth, Dados móveis, 5G
AM1: Carregador, Carregador portátil, Pilha, Cabo USB
AM1: Senha, Impressão digital, Reconhecimento facial
AM1: Google, Wikipédia, Enciclopédia, ChatGPT
AM1: Uber, iFood, Airbnb, Mercado Livre
AM1: Tinder, Bate-papo UOL, Badoo
AM2: Televisão, Telão, Monitor de computador, Tela de cinema
AM1: Impressora, Xerox, Fax, Máquina de escrever
AM1: Telefone fixo, Orelhão, Celular tijolão, Oktok, Pager
AM1: Drone, Robô, Helicóptero de brinquedo, Robô aspirador
AM2: Vírus de computador, Antivírus, Spam, Firewall
AM1: Alexa, Siri, GPS, Waze
AM1: Stories, Live, Reels, Status do WhatsApp
AM1: Curtida, Comentário, Compartilhamento, Seguidor
AM1: Capinha, Película, Suporte de celular
AM1: Câmera fotográfica, Webcam, Filmadora, Câmera de segurança
` },

  transporte: { nome: "Transportes", texto: `
BR1: Gol (carro), Uno (carro), Celta, Palio, Corsa
BR2: Hilux, Strada, Saveiro, S10
BR2: Civic, Corolla, HB20, Onix
BR1: Ônibus escolar, Ônibus de viagem, Ônibus circular, Ônibus de dois andares
BR1: VLT, Teleférico, Bondinho, Trólebus
BR1: Barco de pesca, Pedalinho, Barco a remo, Escuna
BR1: Radar, Cone de trânsito, Olho de gato
BR1: Estepe, Macaco de carro, Chave de roda, Triângulo de sinalização
BR1: Câmbio, Acelerador, Retrovisor, Para-brisa, Porta-malas
BR1: Adesivo de carro, Capa de banco, Cheirinho de carro
BR1: Baliza, Marcha a ré, Ultrapassagem, Contramão
BR1: Bilhete único, Catraca, Banco preferencial
BR1: Carro zero, Carro usado, Carro popular, Carro de luxo
BR1: Selim, Pedal, Guidão, Garupa
MU1: Ferrari, Lamborghini, Porsche, Limusine
AM1: Carro, Moto, Caminhonete, Van, Buggy
AM1: Ônibus, Metrô, Trem, Bonde, Micro-ônibus
AM1: Bicicleta, Triciclo, Monociclo, Bicicleta elétrica, Patinete elétrico
AM1: Avião, Helicóptero, Balão, Foguete, Jatinho, Planador
AM1: Navio, Lancha, Canoa, Jangada, Jet ski, Veleiro
AM1: Caminhão, Carreta, Trator, Retroescavadeira, Caminhão-pipa
AM1: Ambulância, Viatura, Carro de bombeiros, Carro-forte
AM1: Táxi, Carona, Mototáxi, Van escolar
AM1: Carroça, Charrete, Carro de boi, Trenó
AM1: Pneu, Volante, Freio, Embreagem
AM1: Cinto de segurança, Airbag, Capacete, Cadeirinha de bebê
AM1: Semáforo, Faixa de pedestre, Placa de pare, Lombada
AM1: Multa, Pedágio, Blitz, IPVA
AM1: Engarrafamento, Acostamento, Desvio, Rotatória
AM1: Gasolina, Etanol, Diesel, Carro elétrico
AM1: Passagem, Passaporte, Cartão de embarque, Vale-transporte
AM1: Rodovia, Avenida, Ladeira, Beco
AM2: Submarino, Iate, Navio de cruzeiro, Balsa
AM1: Buzina, Sirene, Seta, Farol
` },

  escola: { nome: "Escola e trabalho", texto: `
BR1: Enem, Vestibular, Concurso público, Encceja
BR1: Salário, Décimo terceiro, Férias, Vale-refeição
BR1: Lápis de cor, Tinta guache, Cola colorida, Giz pastel
BR1: Cartolina, Papel sulfite, Papel crepom, EVA
BR1: Caligrafia, Ditado, Leitura
BR1: Adição, Subtração, Multiplicação, Divisão
BR1: Verbo, Substantivo, Adjetivo, Pronome
BR1: Vogal, Consoante, Sílaba, Acento
BR1: Vírgula, Ponto final, Interrogação, Exclamação
BR1: Ensino médio, Ensino fundamental, Educação infantil, Supletivo
BR1: TCC, Estágio, Relatório, Resumo
BR2: Sisu, ProUni, Fies
BR1: Carteira assinada, MEI, Freelancer, Bico (trabalho)
BR1: Demissão, Promoção no trabalho, Aumento, Transferência
BR1: Vale-alimentação, Plano de saúde, Vale-cultura
BR1: Home office, Turno da noite, Meio período
BR1: Protocolo, Ofício, Ata
BR1: Pasta, Arquivo, Gaveteiro, Prancheta
BR1: Post-it, Etiqueta, Adesivo
BR1: Sala de aula, Diretoria, Sala dos professores
BR1: Apostila, Livro didático, Caderno de desenho
BR2: Senai, Senac, Sesc, Sesi
AM1: Lápis, Caneta, Lapiseira, Giz de cera, Canetinha, Marca-texto
AM1: Borracha, Branquinho, Apontador
AM1: Caderno, Agenda, Livro, Bloco de notas, Fichário
AM3: Régua, Esquadro, Transferidor, Fita métrica
AM1: Tesoura, Estilete, Grampeador, Furador
AM1: Quadro-negro, Quadro branco, Cartaz, Mural
AM2: Matemática, Física, Química, Estatística, Biologia
AM1: História, Geografia, Filosofia, Sociologia
AM2: Português, Inglês, Espanhol, Redação
AM1: Educação física, Recreio, Gincana, Excursão
AM1: Prova, Simulado, Seminário, Lição de casa
AM1: Reprovação, Recuperação, Suspensão, Advertência
AM1: Diploma, Certificado, Boletim, Currículo
AM1: Reunião, Entrevista de emprego, Palestra, Treinamento
AM1: Hora extra, Feriado, Folga, Fim de semana
AM1: Crachá, Holerite, Cartão de ponto
AM1: Dicionário, Atlas, Gibi, Revista, Jornal
AM1: Calculadora, Ábaco, Tabuada, Planilha
AM1: Colação de grau, Feira de ciências, Sarau, Olimpíada de matemática
AM1: Merenda, Cantina, Refeitório, Bandejão
` },

  natureza: { nome: "Natureza e clima", texto: `
BR1: Jacarandá, Jequitibá, Araucária, Pau-ferro
BR1: Goiabeira, Jabuticabeira, Laranjeira, Limoeiro
BR1: Hibisco, Bromélia, Antúrio, Violeta, Azaleia
BR1: Arruda, Alfazema, Guiné (planta)
BR2: Jiboia (planta), Costela-de-adão, Zamioculca
BR1: Mormaço, Sereno, Ventania, Chuvisco, Temporal
BR1: Enxurrada, Alagamento, Deslizamento, Seca
BR1: Onda de calor, Frente fria, Friagem
BR2: Pântano, Restinga, Várzea
BR2: Cruzeiro do Sul, Três Marias, Estrela cadente, Via Láctea
BR2: Quartzo, Ametista, Topázio, Água-marinha, Turmalina
BR1: Minério de ferro, Petróleo, Carvão, Gás natural
BR1: Esterco, Adubo, Terra vegetal
BR1: Onda, Maré, Correnteza, Espuma
BR1: Nascer do sol, Meio-dia, Anoitecer
BR1: Broto, Flor, Espinho, Botão de flor
BR1: Eucalipto, Seringueira, Bambu, Palmeira
AM1: Sol, Lua, Estrela, Planeta, Asteroide
AM1: Chuva, Granizo, Neve, Garoa, Tempestade, Geada
AM1: Trovão, Relâmpago, Raio
AM1: Vento, Furacão, Tornado, Brisa
AM1: Verão, Inverno, Outono, Primavera
AM1: Manhã, Madrugada, Entardecer, Meia-noite
AM2: Arco-íris, Eclipse, Pôr do sol, Lua cheia
AM2: Terremoto, Tsunami, Enchente, Avalanche
AM1: Rosa, Girassol, Margarida, Orquídea, Tulipa, Lírio
AM3: Cacto, Babosa, Espada-de-são-jorge, Comigo-ninguém-pode
AM2: Ipê, Mangueira (árvore), Coqueiro, Pinheiro, Bananeira
AM1: Folha, Galho, Raiz, Tronco
AM1: Areia, Terra, Barro, Pedra, Lama
AM1: Mar, Oceano, Lago, Represa
AM2: Ouro, Prata, Bronze, Cobre, Alumínio
AM2: Diamante, Rubi, Esmeralda, Cristal, Safira
AM3: Marte, Júpiter, Saturno, Vênus
AM2: Cometa, Meteoro, Satélite, Disco voador
AM1: Fogo, Fumaça, Brasa, Cinza, Faísca
AM1: Nuvem, Neblina, Orvalho, Vapor
AM1: Ninho, Colmeia, Toca, Formigueiro, Teia
AM2: Concha do mar, Pérola, Coral marinho, Alga
AM1: Grama, Mato, Trevo, Capim
` },

  corpo: { nome: "Corpo e saúde", texto: `
BR1: Coxa, Canela (perna), Batata da perna, Virilha
BR1: Sovaco, Braço, Antebraço, Pulso
BR1: Testa, Papada, Covinha
BR1: Dengue, Chikungunya, Zika, Febre amarela
BR1: Catapora, Sarampo, Caxumba, Rubéola
BR1: Azia, Prisão de ventre, Gases, Má digestão
BR1: Dipirona, Paracetamol, Dorflex, Aspirina
BR1: Vick VapoRub, Salonpas, Gelol, Arnica
BR1: Band-Aid, Esparadrapo, Merthiolate, Gaze
BR1: Soro caseiro, Benzimento, Compressa, Escalda-pés
BR1: Frieira, Assadura, Brotoeja
BR1: Chulé, Mau hálito, Caspa
BR1: Galo na cabeça, Hematoma, Arranhão, Ralado
BR1: Queimadura, Ferroada, Mordida, Picada
BR1: Dente de leite, Dente do siso, Cárie, Obturação
BR2: Miopia, Astigmatismo, Daltonismo, Catarata
BR1: Receita médica, Atestado médico, Encaminhamento, Bula
BR1: Cólica, Enxaqueca, Pontada
BR1: Canhoto, Destro, Ambidestro
BR1: Careca, Grisalho, Ruivo, Loiro
BR1: Banho quente, Banho frio, Banho de mar, Banho de chuva
AM1: Mão, Pé, Dedo, Punho
AM1: Joelho, Cotovelo, Ombro, Tornozelo
AM1: Olho, Orelha, Nariz, Boca, Bochecha
AM1: Sobrancelha, Cílio, Pálpebra, Franja
AM1: Dente, Língua, Gengiva, Lábio
AM1: Coração, Pulmão, Fígado, Rim, Estômago, Intestino
AM1: Cérebro, Crânio, Esqueleto, Coluna
AM1: Unha, Cabelo, Pele, Pelo
AM1: Umbigo, Barriga, Cintura, Costas
AM1: Pescoço, Nuca, Garganta, Queixo
AM1: Gripe, Resfriado, Alergia, Sinusite, Virose
AM1: Dor de cabeça, Dor de dente, Dor de barriga, Dor nas costas
AM1: Febre, Calafrio, Insolação, Suor, Desmaio
AM1: Espirro, Tosse, Soluço, Bocejo, Arroto
AM1: Coceira, Cócegas, Arrepio, Formigamento
AM1: Injeção, Vacina, Soro, Exame de sangue
AM1: Curativo, Gesso, Pontos, Faixa
AM1: Comprimido, Xarope, Pomada, Colírio
AM1: Muleta, Cadeira de rodas, Bengala, Andador
AM1: Termômetro, Estetoscópio, Balança, Medidor de pressão
AM1: Espinha, Cravo (pele), Verruga, Calo
AM1: Ronco, Pesadelo, Sonambulismo, Insônia
AM1: Aparelho dentário, Dentadura, Canal (dente), Clareamento
AM1: Lágrima, Saliva, Remela, Catarro
AM2: Cãibra, Torcicolo, Distensão
AM2: Massagem, Fisioterapia, Acupuntura, Quiropraxia
AM1: Check-up, Ultrassom, Exame de vista, Raio X
` },

  vida: { nome: "Ações", texto: `
BR1: Fofocar, Bisbilhotar, Espiar
BR1: Zoar, Provocar, Imitar
BR1: Enrolar, Disfarçar, Fingir, Enganar
BR1: Gastar, Economizar, Investir, Parcelar
BR1: Bater, Beliscar, Cutucar, Arranhar
BR1: Coçar, Apertar, Massagear, Acariciar
BR1: Olhar, Encarar, Piscar
BR1: Ouvir, Cheirar, Tocar, Provar
BR1: Sentar, Deitar, Agachar, Ajoelhar
BR1: Chegar, Sair, Entrar, Voltar
BR1: Encher, Esvaziar, Derramar, Transbordar
BR1: Misturar, Mexer, Coar, Peneirar
BR1: Descascar, Picar, Ralar, Fatiar
BR1: Beber, Chupar, Morder, Engasgar
BR1: Convidar, Visitar, Receber, Hospedar
BR1: Agradecer, Pedir, Desculpar, Perdoar
BR1: Mandar, Obedecer, Proibir, Permitir
BR1: Trabalhar, Folgar, Contratar, Demitir
BR1: Dobrar, Estender, Torcer, Pendurar
BR1: Vestir, Calçar, Despir, Abotoar
BR1: Postar, Curtir, Compartilhar, Comentar, Seguir
BR1: Baixar, Instalar, Atualizar, Deletar
BR1: Pescar, Caçar, Laçar, Domar
BR1: Rezar, Benzer, Confessar
BR1: Vaiar, Aplaudir, Comemorar
BR1: Capinar, Arar, Semear, Adubar
BR1: Martelar, Serrar, Lixar
BR1: Balançar, Girar, Sacudir, Tremer
BR1: Contar, Somar, Dividir, Multiplicar
BR1: Separar, Reatar, Trair, Ficar
BR1: Cuspir, Arrotar, Vomitar, Babar
BR1: Voar, Planar, Decolar, Pousar
AM1: Dormir, Cochilar, Sonhar, Descansar
AM1: Beijo, Abraço, Cafuné, Cumprimento
AM1: Rir, Sorrir, Gargalhar, Chorar
AM1: Gritar, Cochichar, Cantar, Assobiar
AM1: Correr, Andar, Pular, Engatinhar, Rastejar
AM1: Fofoca, Segredo, Mentira, Boato
AM1: Pegadinha, Piada, Trote, Zoeira
AM1: Ressaca, Enjoo, Tontura
AM1: Dieta, Jejum, Lanche
AM1: Nadar, Boiar, Mergulhar
AM1: Cantada, Elogio, Indireta, Paquera
AM1: Espirrar, Tossir, Bocejar, Soluçar
AM1: Bronca, Castigo, Sermão
AM1: Mudança, Reforma, Faxina
AM1: Varrer, Lavar, Esfregar, Enxaguar
AM1: Cozinhar, Assar, Fritar, Temperar
AM1: Pentear, Escovar, Barbear, Maquiar
AM1: Fotografar, Filmar, Gravar, Desenhar
AM1: Dançar, Rebolar, Sambar, Sapatear
AM1: Dirigir, Estacionar, Buzinar, Frear
AM1: Comprar, Vender, Trocar, Pechinchar
AM1: Viajar, Passear, Acampar, Navegar
AM1: Casar, Noivar, Namorar, Paquerar
AM1: Prometer, Jurar, Apostar, Combinar
AM1: Escrever, Digitar, Rabiscar, Assinar
AM1: Ler, Estudar, Decorar, Pesquisar
AM1: Costurar, Bordar, Tricotar, Remendar
AM1: Plantar, Regar, Colher, Podar
AM1: Cavar, Furar, Enterrar, Tapar
AM1: Empurrar, Puxar, Arrastar, Carregar
AM1: Jogar, Arremessar, Chutar, Rebater
AM1: Abrir, Fechar, Trancar, Destrancar
AM1: Subir, Descer, Escalar, Escorregar
AM1: Comer, Mastigar, Engolir, Lamber
AM1: Soprar, Sugar, Respirar, Suspirar
AM1: Cortar, Rasgar, Quebrar, Amassar
AM1: Colar, Parafusar, Amarrar, Prender
AM1: Pintar, Esboçar, Contornar, Apagar
AM1: Ensinar, Explicar, Treinar, Corrigir
AM1: Perguntar, Responder, Conversar, Discutir
AM1: Elogiar, Criticar, Xingar, Reclamar
AM1: Esconder, Procurar, Achar, Perder
AM1: Ganhar, Competir, Empatar, Desistir
AM1: Emprestar, Doar, Devolver, Roubar
AM1: Esperar, Atrasar, Adiar, Cancelar
AM1: Acordar, Levantar, Espreguiçar, Madrugar
AM1: Lembrar, Esquecer, Imaginar, Adivinhar
AM1: Cair, Tropeçar, Desequilibrar, Rolar
AM1: Queimar, Derreter, Ferver, Congelar
AM1: Acenar, Cumprimentar, Despedir, Abraçar
AM1: Brigar, Lutar, Defender, Atacar
AM1: Construir, Montar, Consertar, Demolir
` },

  ideias: { nome: "Sentimentos e ideias", texto: `
BR1: Trevo de quatro folhas, Ferradura, Figa, Pé de coelho
BR1: Preguiça, Cansaço, Tédio, Desânimo
BR1: Esperança, Fé, Confiança, Gratidão
BR1: Vontade, Desejo, Mania, Vício
BR1: Respeito, Honestidade, Humildade, Gentileza
BR1: Vaidade, Ganância, Egoísmo, Arrogância
BR1: Calma, Paz, Silêncio
BR1: Rico, Pobre, Famoso, Falido
BR1: Segunda-feira, Sexta-feira, Sábado, Domingo
BR1: Janeiro, Fevereiro, Junho, Dezembro
BR1: Ontem, Hoje, Amanhã
BR1: Semana, Mês, Ano, Década
BR1: Minuto, Segundo, Hora
BR1: Sim, Não, Talvez
BR1: Muito, Pouco, Nada, Tudo
BR1: Quente, Frio, Morno, Gelado
BR1: Doce, Salgado, Azedo, Amargo
BR1: Grande, Pequeno, Médio, Gigante
BR1: Duro, Mole, Macio, Áspero
BR1: Velho, Novo, Usado, Moderno
BR1: Bonito, Feio, Charmoso, Elegante
BR1: Rápido, Lento, Apressado
BR1: Azul, Verde, Amarelo, Vermelho
BR1: Preto, Branco, Marrom, Bege
BR1: Círculo, Quadrado, Retângulo, Losango
BR1: Oi, Tchau, Bom dia, Boa noite
BR1: Obrigado, Por favor, Desculpa, Com licença
MU2: Alienígena, Monstro, Pé-grande, ET de Varginha
MU1: Rei, Rainha, Príncipe, Imperador
MU1: Pirata, Ninja, Samurai, Cavaleiro medieval, Viking
AM1: Amor, Paixão, Amizade, Carinho, Admiração
AM1: Raiva, Ódio, Irritação, Impaciência, Ranço
AM1: Medo, Susto, Pânico, Ansiedade, Fobia
AM1: Tristeza, Saudade, Solidão, Mágoa
AM1: Alegria, Felicidade, Empolgação, Alívio, Orgulho
AM1: Vergonha, Timidez, Constrangimento, Arrependimento
AM1: Ciúme, Inveja, Desconfiança
AM1: Fome, Sede, Gula
AM1: Sorte, Azar, Destino, Coincidência
AM1: Coragem, Ousadia, Teimosia, Determinação
AM1: Infância, Adolescência, Maturidade, Terceira idade
AM1: Passado, Futuro, Presente (tempo), Eternidade
AM1: Céu, Paraíso, Inferno
AM1: Anjo, Fada, Gênio da lâmpada, Duende
AM1: Bruxa, Feiticeiro, Vidente, Cartomante
AM1: Fantasma, Zumbi, Múmia, Caveira
AM2: Sereia, Unicórnio, Pégaso
AM1: Signo, Tarô, Horóscopo, Mapa astral
AM1: Promessa, Juramento, Aposta, Compromisso
AM1: Herança, Prêmio da loteria, Tesouro, Fortuna
AM1: Lazer, Aposentadoria, Descanso
AM1: Milagre, Mágica, Truque
` },

  mundo: { nome: "Viagens", texto: `
BR1: Beto Carrero World, Hopi Hari, Beach Park, Playcenter
BR1: Passeio de escuna, Passeio de buggy, Passeio de barco, Passeio a cavalo
BR1: Farofeiro, Banhista, Vendedor de praia
BR1: Check-in, Check-out, Diária
MU1: Disney, Parque da Universal
MU2: Monte Everest, Monte Fuji
MU2: Mona Lisa, A Última Ceia, O Grito, Noite Estrelada
MU3: Disneylândia Paris, Legoland, Six Flags, Europa-Park
MU1: Dólar, Euro, Libra esterlina, Peso argentino, Iene
MU2: Embaixada, Visto americano, Green card, Alfândega
AM1: Mala de rodinhas, Mala de mão, Mochilão
AM2: Mapa, Bússola, Globo terrestre, Placa de estrada
AM1: Barraca de camping, Saco de dormir, Fogueira, Colchão inflável
AM1: Lembrança de viagem, Ímã de geladeira, Cartão-postal, Chaveiro
AM1: Guia turístico, Turista, Mochileiro, Agente de viagem
` },

  objetos: { nome: "Miudezas e bugigangas", texto: `
BR1: Medalhinha, Crucifixo, Imagem de santo
BR1: Garrafa PET, Latinha, Caixa de leite, Vidro de azeitona
BR1: Palito de fósforo, Palito de churrasco, Palito de picolé
BR1: Vela de sete dias, Lamparina, Castiçal, Vela de citronela
BR1: Caderneta, Calendário, Livro de receitas
BR1: Nota fiscal, Recibo, Garantia, Orçamento
BR1: Dedal, Máquina de costura, Fita de cetim
BR1: Espeto, Grelha, Abanador, Pegador de carne
BR1: Vuvuzela, Corneta, Matraca
BR1: Cortador de unha, Pinça, Barbeador
BR1: Cotonete, Lenço umedecido, Absorvente
BR1: Cercadinho, Bebê-conforto, Banheirinha, Mordedor
BR1: Berrante, Sela, Espora, Chicote
BR1: Bibelô, Vaso de vidro, Cinzeiro, Estatueta
AM1: Dinheiro, Moeda, Cédula, Ficha de fliperama
AM1: Sacola plástica, Caixa de papelão, Saco de lixo, Embrulho
AM2: Binóculo, Telescópio, Lupa, Microscópio
AM2: Corda, Barbante, Corrente, Arame, Cadarço
AM1: Lata, Garrafa, Pote de vidro, Galão, Tonel
AM1: Guarda-sol, Barraca de praia, Caixa térmica, Esteira de praia
AM1: Bengala doce, Cajado, Varinha mágica, Espada
AM2: Rede de pesca, Vara de pesca, Anzol, Isca
AM1: Coleira, Focinheira, Casinha de cachorro, Gaiola
AM1: Ração, Petisco, Osso, Areia de gato
AM2: Mamadeira, Chupeta, Fralda, Carrinho de bebê
AM1: Cola quente, Super Bonder, Cola branca, Fita dupla face
AM1: Incenso, Bom Ar, Vela perfumada, Naftalina
AM1: Banner, Outdoor, Panfleto, Letreiro
AM1: Envelope, Selo, Carta, Encomenda
AM1: Bandeira do Brasil, Bandeira de time, Flâmula
AM2: Saco de pancada, Boneco de posto, Boneco João-bobo
AM1: Extintor, Hidrante, Alarme de incêndio
AM1: Coroa, Capacete de viking, Auréola, Chapéu de mágico
AM1: Óculos 3D, Óculos de realidade virtual, Máscara de mergulho
AM1: Carrinho de mão, Carrinho de supermercado, Carrinho de feira
AM2: Enxada, Pá, Foice, Rastelo
AM1: Botijão de gás, Galão de água, Barril de chope
AM1: Cadeira de escritório, Cadeira gamer, Cadeira do dentista
AM1: Busto, Anão de jardim, Espantalho, Manequim
AM1: Álbum de fotos, Diário, Porta-joias, Pergaminho, Cápsula do tempo
` },

  jogadores: { nome: "Craques do esporte", texto: `
BR1: Pelé, Garrincha, Zico, Sócrates (jogador), Roberto Rivellino
BR1: Ronaldo Fenômeno, Romário (jogador), Ronaldinho Gaúcho, Rivaldo (jogador), Bebeto (jogador)
BR1: Neymar Jr., Vinícius Júnior, Rodrygo Goes, Raphinha (atacante), Endrick (atacante)
BR2: Kaká (jogador), Adriano Imperador, Robinho (jogador), Luís Fabiano, Alexandre Pato
BR2: Cafu (lateral), Roberto Carlos (lateral), Daniel Alves, Marcelo (lateral), Jorginho (lateral de 1994)
BR2: Cláudio Taffarel, Marcos (goleiro), Dida (goleiro), Rogério Ceni, Júlio César (goleiro)
BR2: Alisson Becker, Ederson (goleiro), Cássio (goleiro), Weverton (goleiro), Fábio (goleiro)
BR2: Lúcio (zagueiro), Thiago Silva, David Luiz, Marquinhos (zagueiro), Aldair (zagueiro)
BR2: Dunga (jogador), Casemiro (jogador), Gilberto Silva, Paulo Roberto Falcão, Toninho Cerezo
BR2: Hulk (atacante), Reinaldo (ídolo do Galo), Diego Tardelli, Victor (goleiro do Galo), Éder Aleixo
BR3: Tostão, Dirceu Lopes, Wilson Piazza, Alex (ídolo do Cruzeiro), Juan Pablo Sorín
BR2: Gabigol (Gabriel Barbosa), Bruno Henrique (atacante), Giorgian de Arrascaeta, Pedro (atacante), Everton Ribeiro
BR2: Edmundo (o Animal), Túlio Maravilha, Vampeta (jogador), Marcelinho Carioca, Renato Gaúcho
BR2: Felipão (Luiz Felipe Scolari), Tite (técnico), Dorival Júnior, Carlos Alberto Parreira, Mário Zagallo
BR2: Vanderlei Luxemburgo, Cuca (técnico), Muricy Ramalho, Abel Braga, Mano Menezes
BR2: Marta (jogadora), Formiga (jogadora), Cristiane (jogadora), Debinha (jogadora), Sissi (jogadora)
BR1: Ayrton Senna, Nelson Piquet, Emerson Fittipaldi, Rubens Barrichello, Felipe Massa
BR2: Gustavo Kuerten (Guga), Bia Haddad, João Fonseca (tenista), Maria Esther Bueno
BR2: Oscar Schmidt, Hortência (basquete), Magic Paula, Anderson Varejão, Leandrinho (basquete)
BR2: Giba (vôlei), Bernardinho (técnico de vôlei), Ana Moser, Serginho (líbero do vôlei), Fabi (vôlei)
BR2: Anderson Silva, José Aldo, Vitor Belfort, Rodrigo Minotauro, Charles do Bronx
BR2: Rebeca Andrade, Daiane dos Santos, Diego Hypolito, Arthur Zanetti
BR2: César Cielo, Gustavo Borges, Ana Marcela Cunha
BR2: Gabriel Medina, Ítalo Ferreira, Filipe Toledo
BR2: Rayssa Leal, Bob Burnquist, Sandro Dias Mineirinho
BR3: Rafaela Silva, Sarah Menezes, Bia Souza, Mayra Aguiar, Aurélio Miguel
BR3: Robert Scheidt, Martine Grael, Torben Grael, Isaquias Queiroz
BR2: Galvão Bueno, Cléber Machado, Luís Roberto (narrador), Silvio Luiz (narrador), Everaldo Marques
BR2: Walter Casagrande, Craque Neto, Denílson (comentarista), Júnior (ídolo do Flamengo), Caio Ribeiro
BR3: Milton Neves, Tiago Leifert, Craque Daniel, Fernanda Gentil
BR2: Raí (jogador), Müller (jogador), Careca (jogador), Zetti (goleiro)
BR3: Mauro Silva, Branco (lateral), Ricardo Rocha, Márcio Santos
BR2: Edílson Capetinha, Luizão (atacante), Juninho Paulista, Denílson (ponta)
BR3: Djalma Santos, Nilton Santos, Bellini (capitão de 58), Mauro Ramos
BR3: Didi (jogador), Vavá (jogador), Zito (jogador), Coutinho (do Santos)
BR3: Jairzinho, Gérson (Canhotinha de Ouro), Clodoaldo (jogador), Carlos Alberto Torres
BR3: Júnior Baiano, Gonçalves (zagueiro), Roque Júnior, Edmílson (zagueiro)
BR2: Paquetá (jogador), Richarlison, Gabriel Jesus, Antony (atacante)
BR2: Philippe Coutinho, Oscar (meia), Willian (atacante), Fred (atacante)
BR1: São Paulo (time), Santos (time), Portuguesa (time), Bragantino
BR1: Grêmio, Internacional, Juventude, Chapecoense
BR1: Fluminense, Botafogo (time), Bangu, America do Rio
BR2: Bahia (time), Vitória (time), Sport Recife, Náutico
BR2: Ceará (time), Fortaleza (time), Remo (time), Paysandu
BR2: Athletico Paranaense, Coritiba, Goiás (time), Cuiabá (time)
BR3: Ponte Preta, Guarani (time), Mirassol, Novorizontino
BR2: Neo Química Arena, Allianz Parque, Morumbi, Vila Belmiro
BR2: Arena MRV, Arena Independência, Beira-Rio, Arena do Grêmio
BR2: Campeonato Mineiro, Copa do Brasil, Campeonato Paulista, Campeonato Carioca
BR3: Paula Pequeno, Sheilla Castro, Fabiana Claudino, Thaísa Menezes
BR3: Bruninho (vôlei), Marcelo Negrão, Tande (vôlei), Maurício Lima
BR3: Jacqueline Silva (vôlei de praia), Shelda, Adriana Behar, Emanuel Rego
BR3: Joaquim Cruz, Vanderlei Cordeiro de Lima, Maurren Maggi, João do Pulo
BR3: Amanda Nunes, Cris Cyborg, Jéssica Bate-Estaca, Lyoto Machida
BR2: Acelino Popó Freitas, Maguila (boxeador), Éder Jofre, Hebert Conceição
BR3: Daniel Dias (nadador), Clodoaldo Silva (nadador), Terezinha Guilhermina, Gabrielzinho (nadador)
BR3: Flávia Saraiva, Jade Barbosa, Lorrane Oliveira
MU1: Lionel Messi, Cristiano Ronaldo, Kylian Mbappé, Erling Haaland, Robert Lewandowski
MU2: Diego Maradona, Juan Román Riquelme, Carlos Tévez, Gabriel Batistuta, Ángel Di María
MU2: Zinédine Zidane, Thierry Henry, Michel Platini, Antoine Griezmann, Karim Benzema
MU2: David Beckham, Wayne Rooney, Steven Gerrard, Frank Lampard, Harry Kane
MU3: Andrés Iniesta, Xavi Hernández, Sergio Ramos, Iker Casillas, Carles Puyol
MU2: Luis Suárez, Edinson Cavani, Diego Forlán, Loco Abreu, Federico Valverde
MU2: Mohamed Salah, Didier Drogba, Samuel Eto'o, Sadio Mané, Jay-Jay Okocha
MU3: Gianluigi Buffon, Manuel Neuer, Thibaut Courtois, Keylor Navas, Dibu Martínez
MU2: Pep Guardiola, José Mourinho, Carlo Ancelotti, Jürgen Klopp, Jorge Jesus
MU2: Michael Schumacher, Lewis Hamilton, Max Verstappen, Fernando Alonso, Sebastian Vettel
MU2: Roger Federer, Rafael Nadal, Novak Djokovic, Serena Williams, Maria Sharapova
MU2: Michael Jordan, LeBron James, Kobe Bryant, Stephen Curry, Shaquille O'Neal
MU2: Muhammad Ali, Mike Tyson, Evander Holyfield
MU3: Conor McGregor, Ronda Rousey
MU2: Usain Bolt, Carl Lewis, Jesse Owens, Florence Griffith Joyner
MU2: Michael Phelps, Mark Spitz, Ian Thorpe, Katie Ledecky
MU3: Simone Biles, Nadia Comaneci, Olga Korbut
MU3: Khabib Nurmagomedov, Jon Jones, Georges St-Pierre, Israel Adesanya
MU3: Floyd Mayweather, Manny Pacquiao, George Foreman, Joe Frazier
MU3: Magic Johnson, Larry Bird, Kareem Abdul-Jabbar, Scottie Pippen
MU3: Kevin Durant, James Harden, Giannis Antetokounmpo, Nikola Jokic, Luka Doncic
MU3: Los Angeles Lakers, Chicago Bulls, Golden State Warriors, Boston Celtics
MU2: Real Madrid, Barcelona (time), Atlético de Madrid, Sevilla (time)
MU2: Manchester United, Manchester City, Liverpool (time), Chelsea
MU3: Milan (time), Inter de Milão, Juventus, Roma (time)
MU3: Bayern de Munique, Borussia Dortmund, Bayer Leverkusen, RB Leipzig
MU3: Paris Saint-Germain, Olympique de Marselha, Monaco (time), Lyon (time)
MU3: Benfica, Porto (time), Sporting de Lisboa
MU2: Boca Juniors, River Plate, Racing (time argentino), Independiente (time), San Lorenzo
MU3: Peñarol, Nacional do Uruguai, Olimpia (time), Cerro Porteño
MU2: Champions League, Eurocopa, Copa América, Liga Europa
MU3: Wembley, Camp Nou, Santiago Bernabéu, La Bombonera
MU3: Tom Brady, Patrick Mahomes, Peyton Manning, Aaron Rodgers
MU2: Super Bowl, NBA, Wimbledon, Roland Garros
MU3: Tiger Woods, Rory McIlroy, Arnold Palmer
MU3: Niki Lauda, Alain Prost, Nigel Mansell, Mika Häkkinen, Kimi Räikkönen
MU3: Charles Leclerc, Lando Norris, George Russell, Carlos Sainz
MU3: Valentino Rossi, Marc Márquez, Jorge Lorenzo, Casey Stoner
MU3: Carlos Alcaraz, Jannik Sinner, Andy Murray, Pete Sampras
MU3: Venus Williams, Steffi Graf, Martina Navratilova, Monica Seles, Iga Swiatek
MU3: Pavel Nedved, Andriy Shevchenko, Hristo Stoichkov, Davor Suker
MU3: Johan Cruyff, Marco van Basten, Ruud Gullit, Arjen Robben
MU3: Franz Beckenbauer, Gerd Müller, Lothar Matthäus, Thomas Müller
MU3: Paolo Maldini, Roberto Baggio, Andrea Pirlo, Francesco Totti, Fabio Cannavaro
MU3: Eusébio, Luís Figo, Bruno Fernandes, Pepe (zagueiro português)
MU3: Luka Modric, Toni Kroos, Kevin De Bruyne, Jude Bellingham
MU3: Lamine Yamal, Bukayo Saka, Phil Foden, Florian Wirtz, Ousmane Dembélé
MU3: Tony Hawk, Kelly Slater, Shaun White
` },

  cantores: { nome: "Cantores e bandas", texto: `
BR1: Roberto Carlos, Erasmo Carlos, Wanderléa (cantora), Ronnie Von
BR2: Tim Maia, Jorge Ben Jor, Sidney Magal, Wilson Simonal, Ed Motta
BR1: Ivete Sangalo, Claudia Leitte, Daniela Mercury, Margareth Menezes
BR2: Bell Marques, Durval Lelys, Léo Santana, Xanddy (Harmonia do Samba), Compadre Washington
BR1: Anitta (cantora), Ludmilla (cantora), Pabllo Vittar, Iza (cantora), Luísa Sonza
BR1: Chitãozinho e Xororó, Zezé Di Camargo e Luciano, Leandro e Leonardo, Bruno e Marrone
BR2: Jorge e Mateus, Henrique e Juliano, Victor e Leo, César Menotti e Fabiano, Zé Neto e Cristiano
BR2: Milionário e José Rico, Tonico e Tinoco, Tião Carreiro e Pardinho, Pena Branca e Xavantinho
BR1: Gusttavo Lima, Luan Santana, Michel Teló, Eduardo Costa, Leonardo (cantor)
BR1: Marília Mendonça, Maiara e Maraisa, Simone e Simaria, Ana Castela, Lauana Prado
BR2: Sérgio Reis, Almir Sater, Renato Teixeira, Daniel (cantor), Inezita Barroso
BR2: Caetano Veloso, Gilberto Gil, Chico Buarque, Djavan (cantor), Milton Nascimento
BR2: Gal Costa, Maria Bethânia, Elis Regina, Marisa Monte, Rita Lee
BR2: Cássia Eller, Ana Carolina, Adriana Calcanhotto, Zélia Duncan, Maria Gadú
BR2: Raul Seixas, Cazuza (cantor), Renato Russo, Chorão (Charlie Brown Jr.), Lobão (cantor)
BR2: Legião Urbana, Paralamas do Sucesso, Titãs (banda), Capital Inicial, Barão Vermelho
BR2: Skank (banda), Jota Quest, Pato Fu, 14 Bis, Roupa Nova
BR1: Mamonas Assassinas, Raimundos (banda), Charlie Brown Jr., Detonautas Roque Clube, CPM 22
BR2: Zeca Pagodinho, Martinho da Vila, Jorge Aragão, Arlindo Cruz, Diogo Nogueira
BR2: Alcione (cantora), Beth Carvalho, Clara Nunes, Dona Ivone Lara, Leci Brandão
BR3: Cartola (sambista), Noel Rosa, Adoniran Barbosa, Nelson Cavaquinho, Pixinguinha (músico)
BR1: Raça Negra, Só Pra Contrariar, Exaltasamba (grupo de pagode), Molejo (grupo de pagode), Katinguelê (grupo de pagode)
BR2: Thiaguinho (cantor), Péricles (cantor), Belo (cantor), Alexandre Pires, Dilsinho (cantor)
BR2: Luiz Gonzaga, Dominguinhos (sanfoneiro), Sivuca (sanfoneiro), Jackson do Pandeiro, Gonzaguinha (cantor)
BR1: Wesley Safadão, Xand Avião, João Gomes (cantor), Zé Vaqueiro, Nattan (cantor)
BR2: Elba Ramalho, Alceu Valença, Zé Ramalho, Raimundo Fagner, Geraldo Azevedo
BR2: Reginaldo Rossi, Amado Batista, Odair José, Waldick Soriano, Agnaldo Timóteo
BR2: Tom Jobim, Vinicius de Moraes, João Gilberto, Toquinho (cantor), Nara Leão
BR2: Racionais MC's, Emicida (rapper), Marcelo D2, Gabriel o Pensador, Projota (rapper)
BR2: MC Marcinho, Claudinho e Buchecha, Bonde do Tigrão, Tati Quebra Barraco, MC Kevinho
BR1: Padre Marcelo Rossi, Padre Fábio de Melo, Padre Zezinho, Padre Reginaldo Manzotti
BR2: Aline Barros, Fernandinho (cantor gospel), Ana Paula Valadão, Cassiane (cantora gospel), Anderson Freire
BR1: Sandy e Junior, Rouge (grupo), Br'oz (grupo), KLB (grupo), Kid Abelha
BR2: Banda Calypso, Calcinha Preta, Aviões do Forró, Mastruz com Leite
BR2: Ney Matogrosso, Secos e Molhados, Os Mutantes (banda), Novos Baianos
BR2: Lulu Santos, Seu Jorge, Tiago Iorc, Nando Reis, Vanessa da Mata
BR2: Guilherme e Santiago, Edson e Hudson, Rionegro e Solimões, João Paulo e Daniel
BR2: Fernando e Sorocaba, João Bosco e Vinícius, Matheus e Kauan, Israel e Rodolffo
BR3: Clayton e Romário, George Henrique e Rodrigo, Hugo e Guilherme, Marcos e Belutti
BR2: Paula Fernandes, Naiara Azevedo, Roberta Miranda, Yasmin Santos
BR2: Teodoro e Sampaio, Trio Parada Dura, Matogrosso e Mathias, Cascatinha e Inhana
BR2: Revelação (grupo de pagode), Sorriso Maroto, Turma do Pagode, Pixote (grupo de pagode)
BR3: Ferrugem (cantor), Mumuzinho, Tiee, Gustavo Lins
BR3: Bezerra da Silva, Dicró, Moreira da Silva, Almir Guineto
BR2: Fundo de Quintal, Demônios da Garoa, Os Originais do Samba
BR2: Mangueira (escola de samba), Portela, Salgueiro, Beija-Flor (escola de samba)
BR2: Olodum, Ilê Aiyê, Timbalada, Filhos de Gandhy
BR2: É o Tchan, Terra Samba, Companhia do Pagode, Harmonia do Samba
BR2: Chiclete com Banana, Asa de Águia, Banda Eva, Jammil, Cheiro de Amor
BR3: Carlinhos Brown, Luiz Caldas, Saulo Fernandes, Tomate (cantor)
BR2: NX Zero, Fresno, Restart, Cine (banda)
BR3: Sepultura, Angra (banda), Ratos de Porão, Matanza
BR2: Engenheiros do Hawaii, Nenhum de Nós, Biquini Cavadão, RPM (banda)
BR2: O Rappa, Natiruts, Cidade Negra, Planet Hemp
BR2: Los Hermanos, Ira! (banda), Kid Vinil, Blitz (banda)
BR2: Matuê, Filipe Ret, Orochi, L7nnon
BR2: MC Hariel, MC Ryan SP, MC Livinho, MC Poze do Rodo
BR2: MC Sapão, MC Leozinho, MC Créu, Mr. Catra
BR2: Lexa (cantora), Pocah (cantora), Luka (cantora), Kelly Key
BR2: Gloria Groove, Pepê e Neném, Liniker, Majur
BR2: Cavaleiros do Forró, Limão com Mel, Magníficos, Garota Safada
BR3: Tarcísio do Acordeon, Vitor Fernandes, Barões da Pisadinha, Priscila Senna
BR3: Trio Nordestino, Genival Lacerda, Falamansa, Rastapé
BR2: Wando (cantor), Nelson Gonçalves, Cauby Peixoto, Altemar Dutra
BR3: Angela Maria (cantora), Dalva de Oliveira, Emilinha Borba, Marlene (cantora)
BR3: Belchior, Ednardo, Guilherme Arantes, Oswaldo Montenegro
BR3: Lô Borges, Flávio Venturini, Fernando Brant, Wagner Tiso
BR3: Ivan Lins, João Bosco, Edu Lobo, Francis Hime
BR3: Heitor Villa-Lobos, Carlos Gomes (maestro), Chiquinha Gonzaga, Ernesto Nazareth
BR1: Patati Patatá, Balão Mágico, Trem da Alegria, Palavra Cantada
BR3: Gabriela Rocha, Isaías Saad, Thalles Roberto, Regis Danese
MU1: The Beatles, Queen (banda), Rolling Stones, ABBA, Bee Gees
MU1: Michael Jackson, Elvis Presley, Prince (cantor), Madonna (cantora), Freddie Mercury
MU2: Whitney Houston, Mariah Carey, Celine Dion, Tina Turner, Cher (cantora)
MU2: Beyoncé (cantora), Rihanna (cantora), Shakira (cantora), Lady Gaga, Katy Perry
MU2: Taylor Swift, Adele (cantora), Billie Eilish, Ariana Grande, Dua Lipa
MU1: Justin Bieber, Bruno Mars, Ed Sheeran, Justin Timberlake, Shawn Mendes
MU2: Bob Marley, Jimmy Cliff, John Lennon, Bob Dylan, Jimi Hendrix
MU2: Guns N' Roses, AC/DC, Metallica (banda), Iron Maiden, Kiss (banda)
MU2: U2 (banda), Coldplay (banda), Bon Jovi, Aerosmith (banda), Red Hot Chili Peppers
MU2: Backstreet Boys, One Direction, Menudo (grupo), BTS (grupo coreano), Spice Girls
MU2: Julio Iglesias, Luis Miguel, Ricky Martin, Enrique Iglesias, Luis Fonsi
MU2: Wolfgang Amadeus Mozart, Ludwig van Beethoven, Johann Sebastian Bach, Frédéric Chopin
MU2: Laura Pausini, Andrea Bocelli, Luciano Pavarotti, Eros Ramazzotti
MU2: Nirvana, Pearl Jam, Foo Fighters, Green Day
MU3: Pink Floyd, Led Zeppelin, Deep Purple, The Doors
MU3: Scorpions, Van Halen, Mötley Crüe, Def Leppard, Europe (banda)
MU3: The Police, Dire Straits, The Cure, Depeche Mode
MU3: Maroon 5, Imagine Dragons, OneRepublic, The Killers
MU3: Black Eyed Peas, Destiny's Child, Pussycat Dolls, Fifth Harmony
MU2: Eminem, Snoop Dogg, Jay-Z, Kanye West, Drake
MU3: 50 Cent, Tupac Shakur, The Notorious B.I.G., Dr. Dre
MU2: Bad Bunny, J Balvin, Maluma, Daddy Yankee
MU2: Rosalía, Jennifer Lopez, Gloria Estefan
MU2: RBD (grupo), Maná, Los del Río (Macarena)
MU3: Alejandro Sanz, Pablo Alborán, Juanes, Marc Anthony
MU2: Miley Cyrus, Demi Lovato, Selena Gomez, Olivia Rodrigo, Sabrina Carpenter
MU2: Britney Spears, Christina Aguilera, Avril Lavigne, Kesha
MU3: Harry Styles, Sam Smith, Charlie Puth, John Legend
MU3: Lionel Richie, Stevie Wonder, Marvin Gaye, Barry White, Phil Collins
MU3: Ray Charles, Louis Armstrong, Frank Sinatra, Nat King Cole
MU3: Aretha Franklin, Donna Summer, Diana Ross, Gloria Gaynor
MU3: Rod Stewart, Elton John, George Michael, Sting, David Bowie
MU3: Eric Clapton, B.B. King, Carlos Santana, Mark Knopfler
MU2: Janis Joplin, Amy Winehouse, Joni Mitchell, Stevie Nicks
MU2: Mick Jagger, Paul McCartney, Ringo Starr, George Harrison
MU3: Axl Rose, Kurt Cobain, Ozzy Osbourne, Steven Tyler, Dave Grohl
MU3: David Guetta, Calvin Harris, Avicii, Tiësto
MU2: Blackpink, Twice, Stray Kids, Psy (Gangnam Style)
MU3: NSYNC, New Kids on the Block, Westlife, Jonas Brothers
MU3: The Jacksons, Boney M., Village People, Earth Wind and Fire
MU3: Vivaldi, Tchaikovsky, Verdi, Puccini, Richard Wagner
MU3: Plácido Domingo, José Carreras, Maria Callas, Il Divo
MU2: Despacito, Macarena, Gangnam Style, Waka Waka
MU2: Billie Jean, Thriller, Beat It, Bad (música)
MU2: Bohemian Rhapsody, Imagine, Hey Jude, Hotel California
MU3: Carlos Gardel, Mercedes Sosa, Fito Páez, Charly García
` },

  famosos_br: { nome: "Famosos do Brasil", texto: `
BR1: Silvio Santos, Faustão (Fausto Silva), Gugu Liberato, Chacrinha (apresentador), Raul Gil
BR1: Luciano Huck, Marcos Mion, Rodrigo Faro, Celso Portiolli, Marcio Garcia
BR1: Xuxa Meneghel, Angélica (apresentadora), Eliana (apresentadora), Mara Maravilha, Vovó Mafalda
BR2: Hebe Camargo, Ana Maria Braga, Fátima Bernardes, Palmirinha Onofre, Ofélia Anunciato
BR1: Ratinho (apresentador), José Luiz Datena, Marcelo Rezende, Luiz Bacci, Gil Gomes
BR1: William Bonner, Cid Moreira, Sérgio Chapelin, Renata Vasconcellos, Boris Casoy
BR2: Glória Maria, Sandra Annenberg, Maju Coutinho, Patrícia Poeta, Ana Paula Padrão
BR1: Pedro Bial, Jô Soares, Danilo Gentili, Serginho Groisman, Marília Gabriela
BR2: Tony Ramos, Antônio Fagundes, Tarcísio Meira, Francisco Cuoco, Lima Duarte
BR2: Fernanda Montenegro, Glória Pires, Regina Duarte, Susana Vieira, Laura Cardoso
BR2: Wagner Moura, Lázaro Ramos, Selton Mello, Rodrigo Santoro, Matheus Nachtergaele
BR2: Cauã Reymond, Reynaldo Gianecchini, Bruno Gagliasso, Caio Castro, Chay Suede
BR2: Juliana Paes, Grazi Massafera, Paolla Oliveira, Deborah Secco, Cleo Pires
BR2: Adriana Esteves, Taís Araújo, Giovanna Antonelli, Fernanda Torres, Débora Falabella
BR2: Bruna Marquezine, Larissa Manoela, Maisa Silva, Marina Ruy Barbosa, Isis Valverde
BR2: Zeca Camargo, Murilo Benício, Fábio Assunção, Marcello Novaes, Alexandre Borges
BR1: Renato Aragão (Didi), Dedé Santana, Mussum (Os Trapalhões), Zacarias (Os Trapalhões)
BR2: Chico Anysio, Costinha (humorista), Agildo Ribeiro, Ary Toledo, Paulo Silvino
BR1: Paulo Gustavo, Tatá Werneck, Fábio Porchat, Marcelo Adnet, Leandro Hassum
BR2: Tom Cavalcante, Tiririca (humorista), Shaolin (humorista), Batoré (humorista), Zé Lezin
BR2: Whindersson Nunes, Tirullipa (humorista), Carlinhos Maia, GKay (influenciadora), Matheus Ceará
BR2: Dercy Gonçalves, Zezé Macedo, Nair Bello, Berta Loran, Rogéria (atriz)
BR2: Amácio Mazzaropi, Oscarito (comediante), Grande Otelo, Zé do Caixão (José Mojica)
BR2: Gisele Bündchen, Adriana Lima, Alessandra Ambrosio, Luiza Brunet, Ana Hickmann
BR1: Felipe Neto, Luccas Neto, Casimiro Miguel (CazéTV), Virginia Fonseca, Camila Loures
BR2: Juliette Freire, Gil do Vigor, Davi Brito (campeão do BBB), Kleber Bambam, Jean Wyllys
BR2: Sabrina Sato, Sonia Abrão, Luciana Gimenez, Leo Dias, Nelson Rubens
BR2: Alex Atala, Erick Jacquin, Paola Carosella, Rita Lobo, Henrique Fogaça
BR2: Edir Macedo, Silas Malafaia, Valdemiro Santiago, R. R. Soares
BR2: Chico Xavier, Padre Cícero, Irmã Dulce, Frei Galvão
BR2: Carla Perez, Scheila Carvalho, Sheila Mello, Gretchen (cantora), Rita Cadillac
BR2: Narcisa Tamborindeguy, Val Marchiori, Clodovil Hernandes, Ronaldo Ésper
BR2: Drauzio Varella, Doutor Rey (Robert Rey), Augusto Cury, Içami Tiba, Lair Ribeiro
BR2: Joelma (Banda Calypso), Chimbinha (Banda Calypso), Fafá de Belém, Gaby Amarantos
BR2: Carlos Alberto de Nóbrega, Ronald Golias, Jorge Loredo (Zé Bonitinho), Manoel de Nóbrega
BR2: Marcelo Tas, Rafinha Bastos, Marco Luque, Oscar Filho
BR3: Sabrina Parlatore, Marina Person, Cazé Peçanha, João Gordo
BR2: Christine Fernandes, Carolina Dieckmann, Claudia Raia, Vera Fischer
BR3: Betty Faria, Sônia Braga, Christiane Torloni, Lucélia Santos
BR2: Edson Celulari, José Mayer, Marcos Palmeira, Humberto Martins
BR3: Nívea Maria, Eva Wilma, Nicette Bruno, Aracy Balabanian
BR3: Paulo Autran, Raul Cortez, Paulo Gracindo, Mário Lago
BR3: Milton Gonçalves, Zezé Motta, Ruth de Souza, Antônio Pitanga
BR2: Sheron Menezzes, Camila Pitanga, Cris Vianna, Jéssica Ellen
BR2: Mateus Solano, Rodrigo Lombardi, Alexandre Nero, Thiago Lacerda
BR3: Klara Castanho, Mel Maia, Lívia Andrade, Giovanna Ewbank
BR2: Miguel Falabella, Marisa Orth, Luis Gustavo (ator), Cláudia Jimenez
BR2: Ingrid Guimarães, Heloísa Périssé, Mônica Martelli, Samantha Schmütz
BR3: Marcius Melhem, Bruno Mazzeo, Marcos Veras, Gregório Duvivier
BR2: Afonso Padilha, Thiago Ventura, Nando Viana, Rodrigo Marques (humorista)
BR2: Manoel Gomes (Caneta Azul), Inês Brasil, Luva de Pedreiro, Toguro
BR3: Lucas Rangel, Christian Figueiredo, Kéfera Buchmann, Rezende (youtuber), AuthenticGames
BR3: Bianca Andrade (Boca Rosa), Camila Coelho, Niina Secrets
BR2: Viih Tube, Jade Picon, Manu Gavassi, Rafa Kalimann
BR3: Janete Clair, Dias Gomes, Manoel Carlos, Aguinaldo Silva
BR3: Benedito Ruy Barbosa, Walcyr Carrasco, João Emanuel Carneiro, Silvio de Abreu
BR2: Abílio Diniz, Luiza Trajano, Eike Batista, Jorge Paulo Lemann
BR3: Pedro Scooby, Tiago Abravanel, Arthur Aguiar, Douglas Silva
BR3: Mãe Dináh, Robério de Ogum, Márcia Sensitiva
BR3: José Simão, Arnaldo Jabor, Paulo Francis, Reinaldo Azevedo
BR3: Caco Barcellos, Ernesto Paglia, Pedro Bassan, Marcos Uchôa
BR2: Zé Gotinha, Louro José, Xaropinho, Bozo (palhaço)
BR3: Carequinha, Arrelia, Piolin
BR3: Carlinhos de Jesus, Ana Botafogo, Jaime Arôxa, Deborah Colker
BR3: Laerte Coutinho, Angeli (cartunista), Henfil, Glauco (cartunista)
` },

  famosos_mundo: { nome: "Famosos do mundo", texto: `
MU1: Charlie Chaplin, O Gordo e o Magro, Os Três Patetas, Buster Keaton, Mr. Bean (Rowan Atkinson)
MU2: Brad Pitt, Tom Cruise, Leonardo DiCaprio, Johnny Depp, George Clooney
MU2: Angelina Jolie, Julia Roberts, Jennifer Aniston, Sandra Bullock, Cameron Diaz
MU1: Sylvester Stallone, Arnold Schwarzenegger, Bruce Willis, Jean-Claude Van Damme, Steven Seagal
MU2: The Rock (Dwayne Johnson), Vin Diesel, Jason Statham, Paul Walker, Mark Wahlberg
MU2: Jackie Chan, Bruce Lee, Jet Li, Chuck Norris
MU2: Will Smith, Denzel Washington, Morgan Freeman, Samuel L. Jackson, Eddie Murphy
MU2: Jim Carrey, Adam Sandler, Ben Stiller, Robin Williams, Kevin Hart
MU2: Marilyn Monroe, Audrey Hepburn, Elizabeth Taylor, Sophia Loren
MU2: Marlon Brando, Al Pacino, Robert De Niro, Clint Eastwood, Jack Nicholson
MU2: Tom Hanks, Keanu Reeves, Matt Damon, Nicolas Cage, Harrison Ford
MU3: Meryl Streep, Nicole Kidman, Anne Hathaway, Demi Moore, Whoopi Goldberg
MU2: Robert Downey Jr., Chris Evans, Chris Hemsworth, Ryan Reynolds, Hugh Jackman
MU2: Scarlett Johansson, Margot Robbie, Gal Gadot, Emma Watson, Zendaya (atriz)
MU2: Macaulay Culkin, Daniel Radcliffe, Millie Bobby Brown, Tom Holland
MU2: Steven Spielberg, Alfred Hitchcock, Quentin Tarantino, James Cameron, George Lucas
MU2: Walt Disney, Stan Lee, Hanna-Barbera
MU2: Bill Gates, Steve Jobs, Mark Zuckerberg, Elon Musk, Jeff Bezos
MU2: Kim Kardashian, Paris Hilton, Kylie Jenner, Georgina Rodríguez
MU1: Princesa Diana, Rainha Elizabeth II, Rei Charles III, Príncipe William, Kate Middleton
MU1: Papa Francisco, Papa João Paulo II, Papa Bento XVI, Papa Leão XIV
MU2: Madre Teresa de Calcutá, Dalai Lama, São Francisco de Assis, Santa Rita de Cássia
MU1: Roberto Bolaños (Chaves), Ramón Valdés (Seu Madruga), Cantinflas (comediante), Florinda Meza (Dona Florinda), Carlos Villagrán (Quico)
MU2: Thalía (atriz e cantora), Maite Perroni (RBD), Anahí (RBD), Dulce María (RBD), Gabriela Spanic (A Usurpadora)
MU3: Oprah Winfrey, Ellen DeGeneres, Jimmy Fallon, David Letterman
MU2: Coco Chanel, Giorgio Armani, Christian Dior, Gianni Versace, Calvin Klein
MU2: Naomi Campbell, Cindy Crawford, Claudia Schiffer, Kate Moss
MU2: David Copperfield, Mister M (mágico), Harry Houdini, Uri Geller
MU2: MrBeast (youtuber), PewDiePie (youtuber), IShowSpeed (youtuber), Khaby Lame (tiktoker)
MU2: Robert Pattinson, Kristen Stewart, Taylor Lautner, Zac Efron, Vanessa Hudgens
MU3: Jennifer Lawrence, Emma Stone, Natalie Portman, Mila Kunis
MU3: Halle Berry, Viola Davis, Lupita Nyong'o, Octavia Spencer
MU3: Jamie Foxx, Idris Elba, Michael B. Jordan, Chadwick Boseman
MU2: Christian Bale, Ben Affleck, Henry Cavill, Tobey Maguire, Andrew Garfield
MU3: Mel Gibson, Kevin Costner, Richard Gere, Patrick Swayze
MU2: Sean Connery, Roger Moore, Pierce Brosnan, Daniel Craig
MU3: Anthony Hopkins, Ian McKellen, Christopher Lee, Alan Rickman
MU3: Mark Ruffalo, Jeremy Renner, Paul Rudd, Benedict Cumberbatch, Chris Pratt
MU3: Steve Carell, Jack Black, Will Ferrell, Owen Wilson
MU3: Charlie Sheen, Ashton Kutcher, Jim Parsons, Neil Patrick Harris
MU2: Matthew Perry, Matt LeBlanc, David Schwimmer, Courteney Cox
MU3: Antonio Banderas, Javier Bardem, Penélope Cruz, Salma Hayek, Sofía Vergara
MU3: Pedro Pascal, Diego Luna, Gael García Bernal, Ricardo Darín
MU3: Timothée Chalamet, Austin Butler, Jacob Elordi, Glen Powell
MU3: Sydney Sweeney, Jenna Ortega, Anya Taylor-Joy, Florence Pugh
MU3: Christopher Nolan, Martin Scorsese, Stanley Kubrick, Francis Ford Coppola
MU3: Tim Burton, Guillermo del Toro, Peter Jackson, Woody Allen
MU3: Charlize Theron, Uma Thurman, Milla Jovovich, Sigourney Weaver
MU3: Jane Fonda, Barbra Streisand, Bette Davis, Grace Kelly
MU3: James Dean, Humphrey Bogart, John Wayne, Clark Gable, Fred Astaire
MU3: Bud Spencer, Terence Hill, Jerry Lewis, Leslie Nielsen
MU3: Hayao Miyazaki, Akira Toriyama, Osamu Tezuka, Masashi Kishimoto
MU3: Matt Groening, Jim Davis (criador do Garfield), Charles Schulz (criador do Snoopy), Quino (criador da Mafalda)
MU3: Warren Buffett, George Soros, Rockefeller
MU3: Henry Ford, Enzo Ferrari, Ferdinand Porsche, Karl Benz
MU2: Ray Kroc (do McDonald's), Coronel Sanders (do KFC), Howard Schultz (do Starbucks)
MU2: Gordon Ramsay, Jamie Oliver, Buddy Valastro (Cake Boss), Ferran Adrià, Salt Bae
MU3: Jacques Cousteau, Steve Irwin, David Attenborough, Bear Grylls
MU3: Irmãos à Obra, Marie Kondo, Rick Harrison (Trato Feito)
MU2: Príncipe Harry, Meghan Markle, Camilla Parker Bowles, Príncipe Philip
MU3: Grace de Mônaco, Rainha Letizia, Rei Juan Carlos, Rainha Máxima
MU3: Gigi Hadid, Bella Hadid, Heidi Klum, Tyra Banks
MU3: Yves Saint Laurent, Karl Lagerfeld, Donatella Versace, Valentino Garavani
MU3: Verónica Castro, Lucero, Fernando Colunga, William Levy, Eduardo Capetillo
MU3: Bryan Cranston, Aaron Paul, Bob Odenkirk, Peter Dinklage
` },

  historia_br: { nome: "História do Brasil", texto: `
BR1: Dom Pedro I, Dom Pedro II, Dom João VI, Princesa Isabel, Carlota Joaquina
BR1: Pedro Álvares Cabral, Pero Vaz de Caminha, Martim Afonso de Sousa, Tomé de Sousa
BR2: Tiradentes (Joaquim José), Tomás Antônio Gonzaga, Joaquim Silvério dos Reis, Cláudio Manuel da Costa
BR1: Zumbi dos Palmares, Dandara dos Palmares, Chica da Silva, Chico Rei
BR3: José do Patrocínio (abolicionista), Joaquim Nabuco, Luís Gama (abolicionista), Castro Alves, André Rebouças
BR1: Lampião (cangaceiro), Maria Bonita, Corisco (cangaceiro), Antônio Conselheiro
BR3: Anita Garibaldi, Maria Quitéria, Imperatriz Maria Leopoldina, Joana Angélica (heroína da Bahia), Marquesa de Santos
BR2: Marechal Deodoro da Fonseca, Floriano Peixoto, Duque de Caxias, Almirante Tamandaré
BR2: Santos Dumont, Oswaldo Cruz, Carlos Chagas, Vital Brazil, César Lattes
BR3: Marechal Cândido Rondon, Irmãos Villas-Bôas (indigenistas), Cacique Raoni Metuktire, Chico Mendes
BR3: Aleijadinho (escultor), Mestre Ataíde (pintor), Mestre Vitalino (ceramista), Di Cavalcanti (pintor)
BR2: Tarsila do Amaral, Anita Malfatti, Candido Portinari, Romero Britto, Djanira (pintora)
BR2: Oscar Niemeyer, Lúcio Costa, Burle Marx, Lina Bo Bardi
BR2: Machado de Assis, José de Alencar, Lima Barreto, Euclides da Cunha, Aluísio Azevedo
BR2: Carlos Drummond de Andrade, Manuel Bandeira, Mário Quintana, Cecília Meireles, Cora Coralina
BR2: Monteiro Lobato, Ruth Rocha, Ana Maria Machado, Pedro Bandeira
BR2: Jorge Amado, Graciliano Ramos, Guimarães Rosa, Rachel de Queiroz, Ariano Suassuna
BR2: Clarice Lispector, Lygia Fagundes Telles, Conceição Evaristo, Carolina Maria de Jesus, Adélia Prado
BR2: Paulo Coelho, Luis Fernando Verissimo, Nelson Rodrigues, Rubem Alves (escritor), Fernando Sabino
BR2: Paulo Freire, Darcy Ribeiro, Anísio Teixeira, Betinho (Herbert de Souza)
BR2: Padre José de Anchieta, Padre Manuel da Nóbrega, Padre Antônio Vieira, Caramuru (Diogo Álvares)
BR1: Independência do Brasil, Proclamação da República, Abolição da Escravatura, Descobrimento do Brasil
BR2: Inconfidência Mineira, Guerra de Canudos, Revolução Farroupilha, Cabanagem, Balaiada
BR2: Bandeirantes, Tropeiros, Jesuítas, Cangaceiros, Garimpeiros
BR2: Ciclo do ouro, Ciclo do café, Ciclo da borracha, Ciclo da cana-de-açúcar
BR2: Diretas Já, Plano Real, Constituição de 1988, Construção de Brasília
BR2: Casa-grande, Senzala, Quilombo, Engenho de açúcar
BR3: Barão de Mauá (Irineu Evangelista), Assis Chateaubriand, Roberto Marinho, Conde Francesco Matarazzo, Delmiro Gouveia
BR3: Zilda Arns, Dorina Nowill, Nise da Silveira, Maria da Penha, Bertha Lutz
BR3: Barão de Cotegipe, Visconde de Ouro Preto, Barão de Cocais
BR3: Maurício de Nassau, Domingos Calabar, Henrique Dias, Filipe Camarão
BR3: Raposo Tavares, Borba Gato, Fernão Dias, Bartolomeu Bueno (Anhanguera)
BR3: Bento Gonçalves (Farroupilha), Giuseppe Garibaldi, David Canabarro, Sepé Tiaraju
BR3: Luísa Mahin, Tereza de Benguela, Aqualtune
BR3: Hans Staden, Jean de Léry, Jean-Baptiste Debret, Rugendas
BR3: João Cândido (Almirante Negro), Olga Benário, Pagu, Frei Caneca
BR3: Milton Santos, Sérgio Buarque de Holanda, Gilberto Freyre, Florestan Fernandes
BR2: Mário de Andrade, Oswald de Andrade, Menotti del Picchia, Graça Aranha
BR3: Olavo Bilac, Raimundo Correia, Alberto de Oliveira, Cruz e Sousa
BR3: Álvares de Azevedo, Gonçalves Dias, Casimiro de Abreu, Fagundes Varela
BR3: João Cabral de Melo Neto, Ferreira Gullar, Manoel de Barros, Patativa do Assaré
BR3: Ziraldo (escritor), Sylvia Orthof, Tatiana Belinky, Eva Furnari
BR3: Guerra do Paraguai, Guerra do Contestado, Revolta da Vacina, Revolta da Chibata
BR3: Revolução de 1930, Revolução Constitucionalista, Golpe de 1964, Estado Novo
BR3: Semana de Arte Moderna, Tropicália, Jovem Guarda (movimento), Clube da Esquina
BR2: Dia do Fico, Lei Áurea, Lei do Ventre Livre, Grito do Ipiranga
BR2: Pau-brasil, Capitanias hereditárias, Quinto do ouro, Derrama
BR2: Tupinambás, Guaranis, Yanomamis, Pataxós
BR3: Hino da Independência, Bandeira Imperial, Coroa de Dom Pedro II, Museu do Ipiranga
BR2: Cédula de cruzado novo, Congelamento de preços, Confisco da poupança, Cruzado (moeda)
` },

  politicos: { nome: "Políticos", texto: `
BR1: Luiz Inácio Lula da Silva, Jair Bolsonaro, Dilma Rousseff, Michel Temer, Fernando Henrique Cardoso
BR2: Fernando Collor, Itamar Franco, José Sarney, Tancredo Neves, Ulysses Guimarães
BR2: Getúlio Vargas, Juscelino Kubitschek, Jânio Quadros, João Goulart, Eurico Gaspar Dutra
BR3: Washington Luís (presidente), Prudente de Morais (presidente), Campos Sales (presidente), Rodrigues Alves (presidente), Afonso Pena (presidente)
BR3: Humberto Castelo Branco, Artur da Costa e Silva, Emílio Garrastazu Médici, Ernesto Geisel, João Figueiredo
BR2: Aécio Neves, Geraldo Alckmin, José Serra, João Doria, Tarcísio de Freitas
BR2: Ciro Gomes, Marina Silva, Simone Tebet, Heloísa Helena, Fernando Haddad
BR3: Leonel Brizola, Miguel Arraes, Luís Carlos Prestes, Carlos Lacerda
BR2: Paulo Maluf, Mário Covas, Orestes Quércia, Celso Pitta, Marta Suplicy
BR2: Romeu Zema, Fernando Pimentel, Antonio Anastasia, Alexandre Kalil (ex-prefeito de BH), Hélio Garcia (governador de Minas)
BR2: Enéas Carneiro, Levy Fidelix, José Maria Eymael, Cabo Daciolo, Padre Kelmon
BR2: Sérgio Cabral, Anthony Garotinho, Eduardo Paes (prefeito do Rio), Marcelo Crivella, Benedita da Silva
BR2: Alexandre de Moraes, Gilmar Mendes, Joaquim Barbosa, Cármen Lúcia, Sergio Moro
BR3: José Alencar (vice-presidente), Marco Maciel, Hamilton Mourão, Café Filho (presidente)
BR2: Nikolas Ferreira, Guilherme Boulos, Érika Hilton, Kim Kataguiri, Tabata Amaral
BR3: Rui Barbosa, Barão do Rio Branco, José Bonifácio de Andrada, Osvaldo Aranha
BR1: Presidente da República, Vice-presidente, Primeira-dama, Ministro, Senador
BR2: Câmara dos Deputados, Senado, Palácio do Planalto, Supremo Tribunal Federal
BR3: Rodrigo Pacheco, Arthur Lira, Davi Alcolumbre, Hugo Motta
BR2: Renan Calheiros, Eduardo Cunha, Rodrigo Maia, Romero Jucá
BR3: Antônio Carlos Magalhães, Jaques Wagner, Rui Costa, ACM Neto
BR2: Flávio Bolsonaro, Eduardo Bolsonaro, Carlos Bolsonaro, Michelle Bolsonaro
BR3: Gleisi Hoffmann, Jandira Feghali, Luiza Erundina, Manuela d'Ávila
BR2: Damares Alves, Tereza Cristina, Janaina Paschoal, Joice Hasselmann
BR3: Paulo Guedes, Henrique Meirelles, Pedro Malan, Delfim Netto
BR2: Ronaldo Caiado, Ratinho Junior, Eduardo Leite, Helder Barbalho
BR3: José Dirceu, Antonio Palocci, Delúbio Soares, Roberto Jefferson
BR2: Comício, Urna eletrônica, Santinho de político, Horário eleitoral
MU2: Donald Trump, Joe Biden, Barack Obama, Bill Clinton, George Bush (presidente dos EUA)
MU2: Abraham Lincoln, George Washington, John Kennedy, Franklin Roosevelt, Ronald Reagan
MU2: Hillary Clinton, Kamala Harris, Michelle Obama, Jacqueline Kennedy
MU2: Vladimir Putin, Volodymyr Zelensky, Xi Jinping, Kim Jong-un
MU2: Emmanuel Macron, Angela Merkel, Boris Johnson, Margaret Thatcher, Tony Blair
MU2: Javier Milei, Cristina Kirchner, Hugo Chávez, Nicolás Maduro, Evo Morales
MU2: Evita Perón, Juan Perón, Pepe Mujica, Salvador Allende
MU3: Yasser Arafat, Golda Meir, Benjamin Netanyahu, Yitzhak Rabin
MU3: Pedro Sánchez, Giorgia Meloni, Silvio Berlusconi, Marcelo Rebelo de Sousa
MU3: Gustavo Petro, Gabriel Boric, Michelle Bachelet, Alberto Fernández
MU3: Richard Nixon, Jimmy Carter, Gerald Ford, Lyndon Johnson
MU2: ONU, Otan, União Europeia, Mercosul, OMS
MU3: Casa Rosada, Kremlin, Capitólio dos Estados Unidos, Parlamento Britânico
` },

  historia_mundo: { nome: "História do mundo", texto: `
MU2: Cleópatra (rainha do Egito), Rainha Nefertiti, Faraó Tutancâmon, Faraó Ramsés II
MU2: Júlio César (líder romano), Imperador Nero, Marco Antônio (general romano), Imperador Calígula, Otávio Augusto
MU2: Napoleão Bonaparte, Alexandre Magno (o Grande), Gengis Khan, Átila rei dos hunos
MU2: Cristóvão Colombo, Vasco da Gama, Fernão de Magalhães, Marco Polo, Américo Vespúcio
MU2: Joana d'Arc, Maria Antonieta, Rainha Vitória da Inglaterra, Catarina a Grande
MU2: Nelson Mandela, Martin Luther King, Mahatma Gandhi, Malcolm X, Rosa Parks
MU2: Che Guevara, Fidel Castro, Simón Bolívar, Emiliano Zapata
MU3: Winston Churchill, Charles de Gaulle, Mikhail Gorbachev, Theodore Roosevelt
MU3: Karl Marx, Vladimir Lenin, Leon Trotsky, Friedrich Engels
MU2: Albert Einstein, Isaac Newton, Galileu Galilei, Stephen Hawking, Charles Darwin
MU2: Thomas Edison, Graham Bell, Nikola Tesla, Irmãos Wright, Johannes Gutenberg
MU3: Marie Curie, Louis Pasteur, Alexander Fleming, Florence Nightingale
MU3: Sócrates (filósofo), Platão (filósofo), Aristóteles (filósofo), Pitágoras (matemático), Arquimedes (matemático)
MU2: Sigmund Freud, Carl Jung, Jacques Lacan, Jean Piaget
MU3: René Descartes, Friedrich Nietzsche, Jean-Jacques Rousseau, Nicolau Maquiavel, Voltaire (filósofo)
MU2: Leonardo da Vinci, Michelangelo (artista), Rafael Sanzio (pintor), Donatello (escultor)
MU2: Vincent Van Gogh, Pablo Picasso, Salvador Dalí, Claude Monet, Frida Kahlo
MU2: William Shakespeare, Miguel de Cervantes, Victor Hugo, Luís de Camões, Fernando Pessoa
MU3: Agatha Christie, Stephen King, Arthur Conan Doyle, Edgar Allan Poe, J. K. Rowling
MU2: Neil Armstrong (astronauta), Yuri Gagarin, Buzz Aldrin, Laika (cadela no espaço)
MU2: Anne Frank, Helen Keller, Malala Yousafzai, Greta Thunberg
MU1: Moisés (da Bíblia), Noé (da arca), Abraão (da Bíblia), Rei Davi, Rei Salomão
MU1: Adão e Eva, Caim e Abel, Sansão e Dalila, Davi e Golias
MU2: São Pedro, São Paulo apóstolo, São João Batista, Judas Iscariotes, São Jorge
MU2: Zeus (deus grego), Poseidon (deus grego), Hades (deus grego), Apolo (deus grego), Hércules (herói grego)
MU2: Afrodite (deusa grega), Atena (deusa grega), Medusa (mitologia grega), Helena de Troia
MU1: Rei Arthur, Robin Hood, Mago Merlin, Dom Quixote
MU2: Al Capone, Billy the Kid, Bonnie e Clyde, Jesse James
MU2: Barba Negra (pirata), Capitão Gancho, Jack Sparrow, Barba Ruiva (pirata)
MU2: Revolução Francesa, Revolução Industrial, Independência dos Estados Unidos, Revolução Russa
MU1: Primeira Guerra Mundial, Segunda Guerra Mundial, Guerra Fria, Guerra do Vietnã
MU2: Queda do Muro de Berlim, Chegada do homem à Lua, Naufrágio do Titanic, Queda da Bastilha
MU2: Pré-história, Idade Média, Renascimento, Antiguidade
MU2: Gladiador, Faraó, Centurião, Legionário
MU2: Império Romano, Grécia Antiga, Egito Antigo, Mesopotâmia
MU2: Incas, Maias, Astecas, Tupis
MU2: Invenção da roda, Descoberta do fogo, Invenção da escrita, Invenção da pólvora
MU3: Hernán Cortés, Francisco Pizarro, Montezuma, Atahualpa
MU3: Leif Erikson, James Cook, Ernest Shackleton, Roald Amundsen
MU3: Henrique VIII, Elizabeth I, Ricardo Coração de Leão, Guilherme o Conquistador
MU3: Luís XIV (Rei Sol), Luís XVI, Robespierre, Danton
MU3: Pedro o Grande, Ivan o Terrível, Czar Nicolau II, Rasputin
MU3: Espártaco, Cícero, Sêneca, Marco Aurélio
MU3: Homero, Sófocles, Heródoto, Hipócrates, Euclides
MU2: Buda, Confúcio, Maomé, Zaratustra
MU3: São Tomás de Aquino, Santo Agostinho, Martinho Lutero, João Calvino
MU3: Nicolau Copérnico, Johannes Kepler, Tycho Brahe, Edwin Hubble
MU3: Alfred Nobel, James Watt, Samuel Morse, Alessandro Volta
MU3: Gregor Mendel, Dmitri Mendeleev, Antoine Lavoisier, Niels Bohr
MU3: Carl Sagan, Neil deGrasse Tyson, Richard Feynman, Alan Turing, Ada Lovelace
MU3: Jean-Paul Sartre, Simone de Beauvoir, Michel Foucault, Hannah Arendt
MU3: Rembrandt, Johannes Vermeer, Caravaggio, Botticelli
MU3: Gustav Klimt, Edvard Munch, Paul Cézanne, Paul Gauguin
MU3: Andy Warhol, Jackson Pollock, Jean-Michel Basquiat, Banksy
MU3: Auguste Rodin, Antoni Gaudí, Le Corbusier, Zaha Hadid, Frank Lloyd Wright
MU3: Dante Alighieri, Goethe, Oscar Wilde, Lord Byron
MU3: Dostoiévski, Tolstói, Franz Kafka, George Orwell
MU3: Charles Dickens, Jane Austen, Mark Twain, Ernest Hemingway
MU3: Gabriel García Márquez, Pablo Neruda, Jorge Luis Borges, Julio Cortázar
MU3: Eça de Queirós, José Saramago, Florbela Espanca
MU3: J. R. R. Tolkien, C. S. Lewis, George R. R. Martin, Rick Riordan
MU3: Irmãos Grimm, Hans Christian Andersen, Charles Perrault, Lewis Carroll, Esopo
MU3: Júlio Verne, Alexandre Dumas, Robert Louis Stevenson, Daniel Defoe
MU2: Thor (deus nórdico), Odin, Loki, Freya
MU3: Anúbis, Osíris, Ísis, Rá (deus egípcio)
MU2: Minotauro, Ciclope, Centauro, Esfinge
MU2: Cavalo de Troia, Calcanhar de Aquiles, Caixa de Pandora, Labirinto do Minotauro
MU2: Torre de Babel, Dilúvio, Arca da Aliança, Jardim do Éden
MU2: Última Ceia (Bíblia), Sermão da Montanha, Domingo de Ramos
MU3: Peste Negra, Gripe Espanhola, Cruzadas, Inquisição
MU3: Feudalismo, Absolutismo, Iluminismo, Capitalismo
MU3: Bomba de Hiroshima, Ataque a Pearl Harbor, Dia D, Batalha de Stalingrado
MU3: Crise de 1929, Lei Seca nos Estados Unidos, Corrida do Ouro na Califórnia, Velho Oeste
MU3: Queda do Concorde, Acidente de Chernobyl, Explosão do Challenger
MU3: Colosso de Rodes, Farol de Alexandria, Jardins Suspensos da Babilônia, Estátua de Zeus
MU2: Samurais do Japão, Ninjas do Japão, Gueixas, Lutadores de sumô
MU3: Jack o Estripador, Pablo Escobar, El Chapo, Lucky Luciano
MU3: Buffalo Bill, Touro Sentado, Gerônimo, Pocahontas (história real)
` },

  cidades_br: { nome: "Cidades e estados do Brasil", texto: `
BR1: Rio de Janeiro, Salvador, Recife, Fortaleza, Florianópolis
BR1: São Paulo, Belo Horizonte, Curitiba, Brasília, Porto Alegre
BR2: Natal (cidade), João Pessoa, Maceió, Aracaju, São Luís
BR2: Manaus, Belém (cidade), Porto Velho, Rio Branco (cidade), Macapá
BR2: Goiânia, Cuiabá, Campo Grande, Palmas (cidade)
BR2: Niterói, São Gonçalo, Duque de Caxias (cidade), Nova Iguaçu, Petrópolis
BR2: Campinas, Santos (cidade), Guarulhos, Osasco, São Bernardo do Campo
BR2: Ribeirão Preto, Sorocaba, São José dos Campos, Bauru (cidade), Piracicaba
BR2: Contagem (cidade), Betim (cidade), Nova Lima, Sabará, Santa Luzia (cidade)
BR2: Uberlândia, Uberaba, Juiz de Fora, Montes Claros, Governador Valadares
BR1: Ipatinga, João Monlevade, Itabira, Timóteo, Coronel Fabriciano
BR1: Ouro Preto, Mariana (cidade), Tiradentes (cidade), São João del-Rei, Congonhas
BR1: Alvinópolis, Rio Piracicaba, Dom Silvério, Ponte Nova, Santa Bárbara (cidade)
BR2: Diamantina (cidade), Capitólio (cidade), Poços de Caldas, São Lourenço (cidade), Monte Verde
BR2: Viçosa, Lavras (cidade), Divinópolis, Sete Lagoas, Varginha
BR2: Gramado, Canela (cidade), Campos do Jordão, Bento Gonçalves
BR3: Londrina, Maringá, Foz do Iguaçu, Cascavel (cidade), Ponta Grossa
BR2: Joinville, Blumenau, Balneário Camboriú, Chapecó, Itajaí
BR3: Caxias do Sul, Pelotas, Santa Maria (cidade), Passo Fundo
BR2: Porto Seguro, Trancoso, Arraial d'Ajuda, Ilhéus, Itacaré
BR2: Búzios, Cabo Frio, Arraial do Cabo, Angra dos Reis, Paraty
BR2: Guarapari, Vitória (cidade), Vila Velha, Marataízes, Itaúnas
BR2: Porto de Galinhas, Maragogi, Jericoacoara, Praia da Pipa, Canoa Quebrada
BR2: Fernando de Noronha, Ilha Grande, Ilhabela, Ilha do Mel, Morro de São Paulo
BR2: Olinda, Caruaru, Campina Grande, Petrolina (cidade), Garanhuns
BR3: Feira de Santana, Juazeiro da Bahia, Vitória da Conquista, Lençóis (cidade)
BR2: Caldas Novas, Olímpia (cidade), Pirenópolis, Bonito (cidade), Alto Paraíso
BR1: Aparecida do Norte, Juazeiro do Norte, Trindade (cidade), Nova Trento
BR1: Minas Gerais, Goiás, Espírito Santo, Mato Grosso
BR1: Bahia, Pernambuco, Ceará, Paraíba, Alagoas
BR1: Paraná, Santa Catarina, Rio Grande do Sul, Mato Grosso do Sul
BR1: Amazonas, Pará, Acre, Rondônia, Roraima
BR2: Tocantins, Maranhão, Piauí, Sergipe, Amapá
BR1: Copacabana, Ipanema, Leblon, Barra da Tijuca, Botafogo
BR2: Avenida Paulista, Rua 25 de Março, Praça da Sé, Parque Ibirapuera
BR2: Lagoa da Pampulha, Praça da Liberdade, Mercado Central de BH, Mineirão, Serra do Curral
BR1: Cristo Redentor, Pão de Açúcar, Maracanã, Arcos da Lapa, Sambódromo
BR2: Pelourinho, Elevador Lacerda, Farol da Barra, Igreja do Bonfim
BR2: Cataratas do Iguaçu, Chapada Diamantina, Lençóis Maranhenses, Pantanal, Jalapão
BR2: Rocinha, Cidade de Deus (bairro), Complexo do Alemão, Vidigal
BR2: Araxá, Patos de Minas, Patrocínio (cidade), Ituiutaba
BR2: Barbacena, Conselheiro Lafaiete, Itabirito, Ouro Branco (cidade)
BR2: Teófilo Otoni, Caratinga, Manhuaçu, Muriaé
BR2: Brumadinho, Ibirité, Ribeirão das Neves, Vespasiano
BR2: Catas Altas, Barão de Cocais (cidade), São Gonçalo do Rio Abaixo, Nova Era
BR2: Santana do Riacho, Serra do Cipó, Conceição do Mato Dentro, Serro
BR2: Alfenas, Pouso Alegre, Itajubá, Três Corações
BR3: Jundiaí, São Caetano do Sul, Diadema, Mauá (cidade)
BR3: Franca, Araraquara, São Carlos, Barretos
BR3: Ubatuba, Caraguatatuba, São Sebastião (cidade), Bertioga
BR3: Praia Grande, São Vicente, Peruíbe, Itanhaém
BR3: Volta Redonda, Resende, Barra Mansa, Teresópolis
BR3: Macaé, Campos dos Goytacazes, Rio das Ostras, Saquarema
BR3: Santo Antônio de Jesus, Itabuna, Teixeira de Freitas, Barreiras
BR3: Imperatriz (cidade), Marabá, Santarém, Parauapebas
BR3: Parintins, Alter do Chão, Ilha do Marajó, Novo Airão
BR3: Sobral, Crato, Canindé, Quixadá
BR3: Mossoró, Caicó, São Miguel do Gostoso, Genipabu
BR3: Sinop, Rondonópolis, Dourados, Três Lagoas
BR3: Anápolis, Rio Verde, Catalão, Cidade de Goiás
BR3: Parque da Tijuca, Jardim Botânico do Rio, Quinta da Boa Vista, Aterro do Flamengo
BR3: Mirante Dona Marta, Escadaria Selarón, Museu do Amanhã, Lapa carioca
BR3: Tatuapé, Mooca, Vila Madalena, Liberdade (bairro)
BR2: Savassi, Lourdes (bairro), Venda Nova, Barreiro (bairro)
BR2: Congresso Nacional, Catedral de Brasília, Palácio da Alvorada, Ponte JK
BR3: Ópera de Arame, Jardim Botânico de Curitiba, Parque Barigui, Museu do Olho
BR2: Teatro Amazonas, Encontro das Águas, Mercado Ver-o-Peso, Círio de Nazaré
BR2: Inhotim, Gruta de Maquiné, Santuário do Caraça, Parque do Itacolomi
BR2: Serra da Canastra, Serra da Mantiqueira, Serra do Mar, Serra da Capivara
BR3: Pico do Jaraguá, Pedra Azul, Pico da Bandeira, Dedo de Deus
BR3: Praia do Forte, Praia do Francês, Praia do Rosa, Praia da Joaquina
BR3: Avenida Brasil (rua do Rio), Avenida Afonso Pena, Avenida Atlântica, Avenida do Contorno
BR2: Aeroporto de Guarulhos, Aeroporto de Congonhas, Aeroporto de Confins, Aeroporto Santos Dumont
` },

  cidades_mundo: { nome: "Cidades e países do mundo", texto: `
MU1: Paris, Londres, Roma, Madri, Berlim
MU2: Nova York, Los Angeles, Chicago (cidade), São Francisco, Washington (cidade)
MU2: Miami, Orlando (cidade), Las Vegas, Boston (cidade), Honolulu
MU2: Lisboa, Porto (cidade), Fátima, Coimbra, Braga (cidade)
MU2: Barcelona, Sevilha, Valência (cidade), Ibiza
MU2: Milão, Veneza, Florença, Nápoles, Verona
MU2: Amsterdã, Bruxelas, Zurique, Viena, Praga
MU2: Buenos Aires, Montevidéu, Santiago do Chile, Assunção, Lima (cidade)
MU2: Bogotá, Caracas, Quito, La Paz, Cartagena (cidade)
MU2: Bariloche, Mendoza (cidade), Ushuaia, Punta del Este, Córdoba (cidade)
MU2: Tóquio, Pequim, Xangai, Seul, Hong Kong
MU2: Dubai, Abu Dhabi, Doha, Istambul
MU2: Moscou, São Petersburgo, Kiev, Varsóvia
MU2: Jerusalém, Belém de Judá, Nazaré, Meca, Vaticano
MU2: Cairo, Marrakech, Cidade do Cabo, Joanesburgo, Luanda
MU2: Sydney, Melbourne, Auckland, Camberra
MU2: Cidade do México, Acapulco, Cancún, Tijuana
MU2: Toronto, Vancouver, Montreal, Quebec
MU2: Bangcoc, Bali, Singapura, Nova Délhi, Mumbai
MU2: Atenas, Santorini, Mykonos, Creta
MU3: Dublin, Edimburgo, Liverpool, Manchester
MU3: Estocolmo, Oslo, Copenhague, Helsinque
MU1: Argentina, Uruguai, Paraguai, Chile, Bolívia
MU2: Colômbia, Venezuela, Peru (país), Equador, Guiana (país)
MU1: Portugal, Espanha, Itália, França, Grécia
MU2: Alemanha, Holanda, Bélgica, Suíça, Áustria
MU2: Inglaterra, Escócia, Irlanda, País de Gales
MU3: Suécia, Noruega, Dinamarca, Finlândia, Islândia
MU1: Japão, China, Coreia do Sul, Coreia do Norte, Tailândia
MU2: Índia, Paquistão, Nepal, Indonésia
MU2: Israel, Palestina, Líbano, Arábia Saudita, Irã
MU2: Egito, Marrocos, Argélia, Tunísia
MU2: Angola, Moçambique, Cabo Verde, África do Sul, Nigéria
MU1: Estados Unidos, Canadá, México, Austrália, Nova Zelândia
MU2: Cuba, Jamaica, Haiti, República Dominicana, Porto Rico
MU2: Rússia, Ucrânia, Polônia, Turquia, Hungria
MU1: América do Sul, América do Norte, Europa, África, Ásia
MU1: Torre Eiffel, Torre de Pisa, Big Ben, Estátua da Liberdade, Arco do Triunfo
MU1: Pirâmides do Egito, Muralha da China, Coliseu, Machu Picchu, Taj Mahal
MU2: Museu do Louvre, Palácio de Buckingham, Casa Branca, Basílica de São Pedro
MU2: Times Square, Central Park, Hollywood, Ponte do Brooklyn
MU2: Oceano Atlântico, Oceano Pacífico, Mar Mediterrâneo, Mar Morto, Oceano Índico
MU2: Rio Nilo, Rio Sena, Rio Tâmisa, Rio Mississippi
MU2: Deserto do Saara, Deserto do Atacama, Antártida, Alasca
MU2: Cordilheira dos Andes, Alpes Suíços, Himalaia, Everest
MU2: Ilhas Maldivas, Havaí, Bahamas, Aruba, Ilha de Páscoa
MU3: Genebra, Basileia, Lucerna, Berna
MU3: Munique, Hamburgo, Frankfurt, Colônia (cidade)
MU3: Marselha, Nice, Lyon, Bordeaux, Cannes
MU3: Budapeste, Bucareste, Sófia (cidade), Belgrado
MU3: Dubrovnik, Split, Zagreb, Liubliana
MU3: Málaga, Bilbao, Granada, Toledo (cidade)
MU3: Sintra, Évora, Guimarães, Cascais
MU3: Turim, Bolonha, Pisa, Gênova, Palermo
MU3: Capri, Costa Amalfitana, Cinque Terre, Sicília
MU3: Filadélfia, Atlanta, Nova Orleans, Houston
MU3: Seattle, San Diego, Denver, Phoenix
MU3: Rosário, Salta, La Plata, Mar del Plata
MU3: Valparaíso, Viña del Mar, San Pedro de Atacama, Pucón
MU3: Cusco, Arequipa, Nazca, Puno
MU3: Medellín, Cali, San Andrés, Barranquilla
MU2: Punta Cana, Curaçao, San Juan, Havana
MU3: Quioto, Osaka, Hiroshima, Nagasaki
MU3: Kuala Lumpur, Jacarta, Manila, Hanói
MU3: Nairóbi, Lagos, Acra, Dakar, Adis Abeba
MU3: Casablanca, Fez, Túnis, Argel
MU3: Senegal, Gana, Camarões, Costa do Marfim
MU3: Iraque, Síria, Afeganistão, Jordânia, Iêmen
MU3: Catar, Emirados Árabes, Kuwait, Bahrein
MU3: Vietnã, Camboja, Laos, Mianmar
MU3: Malásia, Taiwan, Mongólia, Bangladesh
MU3: Croácia, Sérvia, Eslovênia, Bósnia, Montenegro
MU3: República Tcheca, Eslováquia, Romênia, Bulgária
MU3: Estônia, Letônia, Lituânia, Belarus
MU3: Panamá, Costa Rica, Nicarágua, Honduras
MU3: Mônaco, San Marino, Andorra, Liechtenstein
MU3: Suriname, Guiana Francesa, Ilhas Malvinas, Trinidad e Tobago
MU3: Texas, Califórnia, Flórida, Nova Jersey, Alabama
MU3: Torre de Londres, London Eye, Abadia de Westminster, Stonehenge
MU3: Sagrada Família, Parque Güell, Alhambra, Plaza Mayor de Madri
MU3: Notre-Dame, Palácio de Versalhes, Sacré-Coeur, Champs-Élysées
MU3: Fontana di Trevi, Capela Sistina, Panteão de Roma, Praça de São Marcos
MU3: Empire State, Torres Gêmeas, One World Trade Center, Chrysler Building
MU3: Burj Khalifa, Petronas Towers, Taipei 101, Torre de Xangai
MU3: Golden Gate, Tower Bridge, Ponte Carlos, Ponte dos Suspiros
MU2: Grand Canyon, Yellowstone, Cataratas do Niágara, Monument Valley
MU3: Acrópole de Atenas, Petra, Angkor Wat, Chichén Itzá, Teotihuacán
MU3: Monte Vesúvio, Monte Etna, Krakatoa, Mauna Loa
MU3: Lago Titicaca, Lago Ness, Mar Cáspio, Lago Vitória
MU3: Rio Danúbio, Rio Reno, Rio Ganges, Rio Yangtzé
MU3: Canal do Panamá, Canal de Suez, Estreito de Gibraltar, Estreito de Magalhães
MU3: Ilhas Galápagos, Bora Bora, Ilhas Seychelles, Zanzibar
MU3: Museu Britânico, Museu do Prado, Metropolitan Museum, Galeria Uffizi
MU3: Patagônia, Terra do Fogo, Sibéria, Groenlândia, Lapônia
MU3: Praça Tiananmen, Praça Vermelha, Praça de Maio, Trafalgar Square
MU1: Inglês (idioma), Francês (idioma), Italiano (idioma), Alemão (idioma)
MU2: Mandarim, Japonês (idioma), Coreano (idioma), Árabe (idioma)
` },

  marcas: { nome: "Marcas e lojas", texto: `
BR1: Casas Bahia, Magazine Luiza, Ponto Frio, Ricardo Eletro
BR1: Lojas Americanas, Havan, Leader (loja), Marisa
BR1: Renner, Riachuelo, C&A, Pernambucanas
BR1: Natura, O Boticário, Avon, Jequiti
BR1: Supermercados BH, Pão de Açúcar (supermercado), Assaí, Atacadão
BR2: Droga Raia, Drogasil, Pague Menos, Drogaria Araujo
BR1: Banco do Brasil, Caixa Econômica, Bradesco, Itaú
BR1: PicPay, Banco Inter, Mercado Pago, PagBank
BR1: TV Globo, SBT, Record, Band
BR1: Skol, Brahma, Antarctica, Itaipava
BR2: Guaraná Antarctica, Dolly, Mate Couro, Guaraná Jesus
BR1: Bombril, Assolan, Ypê, Omo
BR1: Vivo (operadora), Tim (operadora), Claro (operadora), Oi (operadora)
BR1: Gol Linhas Aéreas, Azul Linhas Aéreas, Varig, Vasp
BR1: Sadia, Perdigão, Seara, Friboi
BR1: Garoto (chocolate), Lacta, Cacau Show, Kopenhagen
BR1: Bis, Sonho de Valsa, Ouro Branco (bombom), Serenata de Amor
BR2: Ypióca, Cachaça 51, Velho Barreiro, Pitú
BR2: Kichute, Conga, Bamba (tênis)
BR1: Bob's, Habib's, Giraffas, Spoleto
BR1: Petrobras, Ipiranga (posto), Vale
BR1: Tramontina, Brastemp, Consul, Arno
BR1: Rider, Ipanema (chinelo), Melissa, Grendene
BR1: Café Pilão, Café 3 Corações, Café Melitta, Café Caboclo
BR1: Passatempo, Trakinas, Negresco, Bono
BR1: Fandangos, Baconzitos, Cebolitos, Torcida (salgadinho)
BR1: Halls, Trident, Bubbaloo, Ploc
BR1: Diamante Negro, Prestígio, Chokito, Baton, Charge
BR1: Chicabon, Cornetto, Eskibon, Fruttare
BR1: Maggi, Knorr, Hellmann's, Quero (marca)
BR1: Qualy, Doriana, Delícia (margarina), Vigor
BR2: Itambé, Piracanjuba, Parmalat, Elegê
BR1: Veja (limpeza), Pinho Sol, Ajax, Cif
BR1: Rexona, Dove, Monange, Nivea
BR1: Colgate, Oral-B, Sorriso (pasta de dente), Close Up
BR1: Palmolive, Lux, Phebo, Protex
BR2: Pantene, Elseve, Salon Line, Seda (xampu)
BR1: Faber-Castell, Bic, Tilibra, Pritt
BR2: Outback, Madero, China in Box, Coco Bambu
BR1: Nubank, C6 Bank, Neon, Will Bank
BR2: Localiza, Movida, Unidas
BR1: Electrolux, Mondial, Britânia, Philco
MU1: McDonald's, Burger King, KFC, Subway
MU2: Starbucks, Dunkin' Donuts, Krispy Kreme, Häagen-Dazs
MU1: Pepsi, Sprite, Dr Pepper, Schweppes, Red Bull
MU2: Heineken, Budweiser, Corona (cerveja), Stella Artois
MU2: Johnnie Walker, Jack Daniel's, Absolut, Smirnoff
MU1: Nike, Adidas, Puma, Mizuno, Asics
MU2: Gucci, Prada, Louis Vuitton, Chanel
MU2: Rolex, Cartier, Tiffany, Swarovski
MU1: Zara, H&M, Shein, Gap, Lacoste
MU1: Toyota, Honda, Nissan, Hyundai
MU1: Volkswagen, Fiat, Renault, Peugeot
MU1: BMW, Mercedes-Benz, Audi, Volvo
MU1: Chevrolet, Ford, Jeep, Dodge, Tesla
MU2: Harley-Davidson, Yamaha, Kawasaki, Suzuki
MU1: Apple, Samsung, Xiaomi, Motorola
MU1: Microsoft, IBM, Intel, Dell, HP
MU1: Amazon, eBay, AliExpress, Shopee
MU1: Coca Zero, Nutella, Oreo, Kinder Ovo
MU1: KitKat, Snickers, M&M's, Toblerone
MU1: Pringles, Doritos, Cheetos, Ruffles
MU1: Visa, Mastercard, American Express, PayPal
MU2: Boeing, Airbus, Air France, American Airlines, Emirates
MU1: Playmobil, Barbie, Hot Wheels, Fisher-Price
MU1: Philips, Sony, LG, Panasonic
MU1: Nestlé, Unilever, Danone, Kellogg's
` },

  livros: { nome: "Livros", texto: `
BR2: Dom Casmurro, Memórias Póstumas de Brás Cubas, Quincas Borba, O Alienista
BR2: Capitu, Bentinho, Escobar (de Dom Casmurro), Brás Cubas
BR3: Iracema, O Guarani, Senhora (livro), A Moreninha
BR3: Vidas Secas, O Quinze, Grande Sertão Veredas, São Bernardo (livro)
BR2: Capitães da Areia, Gabriela Cravo e Canela, Tieta do Agreste, Dona Flor e Seus Dois Maridos
BR3: O Cortiço, Triste Fim de Policarpo Quaresma, Os Sertões, Macunaíma
BR2: Emília (boneca), Visconde de Sabugosa, Narizinho, Dona Benta, Tia Nastácia
BR3: Marcelo Marmelo Martelo, A Bolsa Amarela, O Meu Pé de Laranja Lima, Flicts
BR3: Jeca Tatu, Macabéa, Baleia (cachorrinha), João Grilo
MU2: Dom Quixote (livro), Os Miseráveis, O Corcunda de Notre-Dame, Os Três Mosqueteiros
MU1: Romeu e Julieta (peça), Hamlet, Macbeth, Otelo
MU2: Drácula, Frankenstein, O Médico e o Monstro, O Homem Invisível
MU3: 1984 (livro), A Revolução dos Bichos, Admirável Mundo Novo, Fahrenheit 451
MU2: Moby Dick, Robinson Crusoé, A Ilha do Tesouro, As Viagens de Gulliver
MU1: Alice no País das Maravilhas, O Mágico de Oz, A História sem Fim, A Fantástica Fábrica de Chocolate
MU2: O Diário de Anne Frank, A Menina que Roubava Livros, O Menino do Pijama Listrado, O Caçador de Pipas
MU2: Crepúsculo, Jogos Vorazes, Divergente, A Culpa é das Estrelas
MU2: O Código Da Vinci, Anjos e Demônios, O Nome da Rosa, Assassinato no Expresso do Oriente
MU1: Bíblia, Alcorão, Torá, Livro dos Mortos
MU2: Diário de um Banana, Capitão Cueca, Onde Está Wally, O Pequeno Nicolau
MU3: Orgulho e Preconceito, Jane Eyre, O Morro dos Ventos Uivantes, Mulherzinhas
MU2: Asterix, Tintim, Mafalda, Garfield, Snoopy
` },
};
