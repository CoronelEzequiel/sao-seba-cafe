import { CoffeeProfile, BrewMethod, QuickPrompt } from '../types';

export const SÃO_SEBA_COFFEES: CoffeeProfile[] = [
  {
    id: 'maresias',
    name: 'Maresias Wave Roast',
    beach: 'Praia de Maresias',
    tagline: 'Energia intensa para quem vive o ritmo das ondas e do surf.',
    roastLevel: 'Média-Escura',
    roastNumber: 4,
    altitude: '1.150m',
    origin: 'Sul de Minas & Mogiana Paulista',
    variety: 'Catuaí Vermelho',
    process: 'Natural',
    sensoryNotes: ['Cacau 70%', 'Avelã tostada', 'Caramelo denso', 'Toque de noz-moscada'],
    acidity: 2,
    body: 5,
    sweetness: 4,
    idealMoment: 'Pós-surf matinal, energia para treinar ou espresso para começar o dia com vigor.',
    beachVibe: 'Ondas fortes, galera do surf, pôr do sol animado e vibe esportiva.',
    pairings: [
      { name: 'Pão de Queijo da Canastra', description: 'O salgado e a gordura do queijo equilibram o cacau potente.', category: 'Salgado' },
      { name: 'Brownie com Castanhas', description: 'Harmonização por semelhança com as notas tostadas e chocolate.', category: 'Doce' },
      { name: 'Açaí Puro com Banana', description: 'Contraste refrescante e energético típico do litoral.', category: 'Fruta' }
    ],
    recommendedBrewMethods: ['espresso', 'aeropress', 'moka'],
    waterTemp: '90°C a 92°C (evita extrair amargor excessivo na torra média-escura)',
    brewRatio: '1:14 (ou 1:2 no Espresso tradicional)',
    description: 'Um café robusto, encorpado e marcante, feito para honrar a praia mais famosa do surf brasileiro. Sua torra média-escura destaca a cremosidade e notas de chocolate amargo.',
    color: '#8B4513',
    accentColor: '#D97706'
  },
  {
    id: 'juquehy',
    name: 'Juquehy Sunset Velvet',
    beach: 'Praia de Juquehy',
    tagline: 'Elegância aveludada com notas nobres para momentos de requinte.',
    roastLevel: 'Média',
    roastNumber: 3,
    altitude: '1.280m',
    origin: 'Cerrado Mineiro (Região Vulcânica)',
    variety: 'Mundo Novo & Bourbon Amarelo',
    process: 'Cereja Descascado (CD)',
    sensoryNotes: ['Chocolate Belga', 'Amêndoas douradas', 'Flor de laranjeira', 'Caramelo'],
    acidity: 3,
    body: 4,
    sweetness: 5,
    idealMoment: 'Brunch descontraído, fim de tarde na varanda ou sobremesa de um bom almoço litorâneo.',
    beachVibe: 'Praia sofisticada, areia clara, mar calmo com famílias e gastronomia de alto padrão.',
    pairings: [
      { name: 'Bolo de Cenoura com Calda de Chocolate', description: 'A doçura do bolo realça a complexidade do Bourbon Amarelo.', category: 'Doce' },
      { name: 'Croissant com Manteiga Trufada', description: 'Massa folhada e aveludada casa perfeitamente com o corpo sedoso.', category: 'Salgado' },
      { name: 'Queijo Minas Padrão Meia Cura', description: 'Equilíbrio sutil de salinidade e doçura láctea.', category: 'Queijo' }
    ],
    recommendedBrewMethods: ['v60', 'french-press', 'aeropress'],
    waterTemp: '92°C a 94°C',
    brewRatio: '1:15 (20g de café para 300g de água)',
    description: 'Inspirado no charme de Juquehy, este blend combina doçura natural com um toque floral discreto e uma finalização sedosa e persistente.',
    color: '#92400E',
    accentColor: '#F59E0B'
  },
  {
    id: 'camburi',
    name: 'Camburi Wild Aroma (Microlote)',
    beach: 'Praias de Camburi & Camburizinho',
    tagline: 'Explosão frutada e acidez vibrante que reflete a Mata Atlântica e o mar.',
    roastLevel: 'Clara',
    roastNumber: 1,
    altitude: '1.350m',
    origin: 'Mantiqueira de Minas',
    variety: 'Geisha & Arara',
    process: 'Fermentação Anaeróbica Suave',
    sensoryNotes: ['Pêssego maduro', 'Maracujá doce', 'Mel silvestre', 'Jasmim fresco'],
    acidity: 5,
    body: 2,
    sweetness: 5,
    idealMoment: 'Manhãs ensolaradas, café gelado refrescante (Iced Coffee/Cold Brew) ou apreciação em métodos filtrados.',
    beachVibe: 'Encontro do rio com o mar, natureza exuberante, trilhas e alta gastronomia.',
    pairings: [
      { name: 'Torta de Limão Siciliano ou Maracujá', description: 'Harmonização cítrica brilhante e refrescante.', category: 'Doce' },
      { name: 'Salada de Frutas Tropicais com Mel', description: 'Eleva as notas naturais de frutas amarelas do café.', category: 'Fruta' },
      { name: 'Torrada de Brioche com Queijo de Cabra e Mel', description: 'Contraste sublime entre acidez, cremosidade e doçura.', category: 'Queijo' }
    ],
    recommendedBrewMethods: ['v60', 'chemex', 'cold-brew'],
    waterTemp: '93°C a 95°C (água mais quente extrai melhor a doçura e acidez complexa da torra clara)',
    brewRatio: '1:16 (18g de café para 290g de água)',
    description: 'Um microlote premiado de torra clara com acidez cítrica vívida e perfume inebriante. Perfeito para os paladares que buscam notas exóticas e complexas.',
    color: '#B45309',
    accentColor: '#10B981'
  },
  {
    id: 'ilhabela',
    name: 'Canal de Ilhabela Breeze',
    beach: 'Centro Histórico & Canal de Ilhabela',
    tagline: 'A brisa clássica do canal com notas de rapadura e frutas tropicais.',
    roastLevel: 'Média',
    roastNumber: 3,
    altitude: '1.200m',
    origin: 'Alta Mogiana',
    variety: 'Catuaí Amarelo',
    process: 'Natural Seco em Terreiro Suspenso',
    sensoryNotes: ['Rapadura pura', 'Manga', 'Cana-de-açúcar', 'Chocolate ao leite'],
    acidity: 3,
    body: 4,
    sweetness: 5,
    idealMoment: 'Tarde contemplativa vendo as velas dos barcos no canal de Ilhabela ou café da tarde tradicional.',
    beachVibe: 'Velas brancas no canal, casario colonial do Centro Histórico e brisa marinha constante.',
    pairings: [
      { name: 'Bolo de Fubá Cremoso com Goiabada', description: 'Harmonização caiçara clássica e acolhedora.', category: 'Doce' },
      { name: 'Tapioca de Coco Fresco com Queijo Coalho', description: 'O coco e o queijo casam perfeitamente com a rapadura.', category: 'Salgado' },
      { name: 'Fruta Fresca: Abacaxi Grelhado com Canela', description: 'Realça as notas tropicais de caldo de cana e manga.', category: 'Fruta' }
    ],
    recommendedBrewMethods: ['french-press', 'v60', 'cold-brew'],
    waterTemp: '92°C a 94°C',
    brewRatio: '1:14 (25g café para 350g água)',
    description: 'Traz a alma caiçara e o calor do litoral norte. Doce por natureza com final suave de caldo de cana e frutas amarelas.',
    color: '#0891B2',
    accentColor: '#06B6D4'
  },
  {
    id: 'barra-do-sahy',
    name: 'Barra do Sahy Floral Peace',
    beach: 'Praia da Barra do Sahy',
    tagline: 'Paz, serenidade e notas florais delicadas para desacelerar o tempo.',
    roastLevel: 'Média-Clara',
    roastNumber: 2,
    altitude: '1.300m',
    origin: 'Matas de Minas',
    variety: 'Bourbon Vermelho',
    process: 'Fully Washed (Lavado)',
    sensoryNotes: ['Flor de Jasmim', 'Baunilha de Madagascar', 'Castanha-do-Pará', 'Maçã Vermelha'],
    acidity: 4,
    body: 3,
    sweetness: 4,
    idealMoment: 'Momento de meditação, leitura tranquila sob a sombra das amendoeiras ou piquenique na areia.',
    beachVibe: 'Refúgio bucólico, formato de ferradura, mar calmo e atmosfera tranquila de vilarejo.',
    pairings: [
      { name: 'Biscoitos Amanteigados Finos', description: 'Textura crocante que derrete na boca com a delicadeza floral.', category: 'Doce' },
      { name: 'Cheesecake de Frutas Vermelhas', description: 'Acidez da fruta casa com a leveza do Bourbon lavado.', category: 'Doce' },
      { name: 'Queijo Brie com Nozes', description: 'Harmonia suave e refinada com o toque de castanhas.', category: 'Queijo' }
    ],
    recommendedBrewMethods: ['v60', 'chemex', 'aeropress'],
    waterTemp: '91°C a 93°C',
    brewRatio: '1:15 (20g café para 300g água)',
    description: 'Um café de extrema delicadeza, corpo límpido e aroma floral relaxante. Conecta quem bebe à serenidade incomparável da Barra do Sahy.',
    color: '#059669',
    accentColor: '#34D399'
  },
  {
    id: 'boicucanga',
    name: 'Boiçucanga Golden Sunset',
    beach: 'Praia de Boiçucanga',
    tagline: 'Intensidade e calor do pôr do sol mais espetacular do Litoral Norte.',
    roastLevel: 'Média-Escura',
    roastNumber: 4,
    altitude: '1.180m',
    origin: 'Cerrado Mineiro',
    variety: 'Topázio Imperial',
    process: 'Natural Fermentado',
    sensoryNotes: ['Melaço de cana', 'Chocolate 80%', 'Cardamomo', 'Toffee'],
    acidity: 2,
    body: 5,
    sweetness: 4,
    idealMoment: 'Assistir ao pôr do sol no horizonte marítimo ou para acompanhar sobremesas intensas à noite.',
    beachVibe: 'O único pôr do sol no mar em São Sebastião, orla gastronômica e energia acolhedora.',
    pairings: [
      { name: 'Brigadeiro Gourmet com Cacau', description: 'A força do cacau potencializa as notas de melaço.', category: 'Doce' },
      { name: 'Torta Banoffee com Canela', description: 'Doce de leite e banana combinam perfeitamente com o toffee.', category: 'Doce' },
      { name: 'Empada de Palmito Pupunha Local', description: 'Sabor caiçara autêntico com a densidade do café.', category: 'Salgado' }
    ],
    recommendedBrewMethods: ['moka', 'espresso', 'french-press'],
    waterTemp: '89°C a 92°C',
    brewRatio: '1:12 a 1:14',
    description: 'Corpo denso, crema espessa e final prolongado de especiarias e melaço. Uma experiência tão marcante quanto o crepúsculo dourado de Boiçucanga.',
    color: '#DC2626',
    accentColor: '#F97316'
  },
  {
    id: 'toque-toque',
    name: 'Toque-Toque Cristal Blend',
    beach: 'Praias de Toque-Toque Pequeno & Grande',
    tagline: 'O equilíbrio perfeito das águas cristalinas para o café de todos os dias.',
    roastLevel: 'Média',
    roastNumber: 3,
    altitude: '1.220m',
    origin: 'Sul de Minas',
    variety: 'Catuaí 2SL',
    process: 'Honey Process',
    sensoryNotes: ['Caramelo amanteigado', 'Cereja em calda', 'Chocolate ao leite', 'Avelã'],
    acidity: 3,
    body: 4,
    sweetness: 5,
    idealMoment: 'Café da manhã com a família, pausa no trabalho ou café da tarde com amigos.',
    beachVibe: 'Águas claras e calmas, vila de pescadores tradicional e tranquilidade cristalina.',
    pairings: [
      { name: 'Pão Artesanal na Chapa com Requeijão', description: 'O clássico brasileiro que harmoniza com a doçura do Honey.', category: 'Salgado' },
      { name: 'Cookies Artesanais de Gotas de Chocolate', description: 'Dupla infalível para todas as horas.', category: 'Doce' },
      { name: 'Torta de Maçã com Canela', description: 'Realça as notas de cereja e caramelo amanteigado.', category: 'Doce' }
    ],
    recommendedBrewMethods: ['v60', 'french-press', 'moka'],
    waterTemp: '91°C a 93°C',
    brewRatio: '1:15 (20g café para 300g água)',
    description: 'Doçura amanteigada proporcionada pelo processo Honey. Extremamente versátil, agrada tanto iniciantes quanto apreciadores experientes.',
    color: '#4F46E5',
    accentColor: '#818CF8'
  },
  {
    id: 'pauba',
    name: 'Paúba Reserva Fermentada',
    beach: 'Praia de Paúba',
    tagline: 'Edição limitada com perfil exótico para apreciadores de cafés especiais raros.',
    roastLevel: 'Média-Clara',
    roastNumber: 2,
    altitude: '1.400m',
    origin: 'Chapada Diamantina & Mantiqueira',
    variety: 'Gesha Reserva',
    process: 'Fermentação Anaeróbica 72h',
    sensoryNotes: ['Frutas vermelhas licorosas', 'Framboesa', 'Cacau fino', 'Toque de rum'],
    acidity: 4,
    body: 4,
    sweetness: 5,
    idealMoment: 'Celebrações especiais, degustação às cegas ou harmonização com alta gastronomia.',
    beachVibe: 'Praia aconchegante encravada entre montanhas, areias douradas e pôr do sol intimista.',
    pairings: [
      { name: 'Queijo Brie com Geleia de Framboesa', description: 'Complementa a complexidade das frutas licorosas.', category: 'Queijo' },
      { name: 'Chocolate 85% com Flor de Sal', description: 'Harmonização de contraste de alta elegância.', category: 'Doce' },
      { name: 'Tábua de Frutas Secas e Nozes Pecan', description: 'Textura e sabor para prolongar a degustação.', category: 'Fruta' }
    ],
    recommendedBrewMethods: ['v60', 'aeropress', 'chemex'],
    waterTemp: '92°C a 94°C',
    brewRatio: '1:16 (16g café para 260g água)',
    description: 'Nosso café mais exclusivo: notas licorosas e perfil aromático que lembra frutas vermelhas maduras e especiarias doces.',
    color: '#7C3AED',
    accentColor: '#A78BFA'
  }
];

export const SÃO_SEBA_BREW_METHODS: BrewMethod[] = [
  {
    id: 'v60',
    name: 'Hario V60 / Coado Clássico',
    subtitle: 'Extrai acidez límpida, doçura e notas florais/frutadas sutis.',
    iconName: 'Coffee',
    waterTemp: '92°C – 94°C',
    tempRange: [92, 94],
    ratio: '1:15 ou 1:16 (20g de café para 300g–320g de água)',
    grindSize: 'Média (lembra sal marinho ou açúcar cristal)',
    totalTime: '2m30s a 3m15s',
    bestForBeaches: ['camburi', 'barra-do-sahy', 'toque-toque', 'juquehy'],
    steps: [
      { time: '0:00 - 0:45', title: 'Escalfe e Pré-infusão (Blooming)', instruction: 'Escalde o filtro de papel com água quente e descarte. Adicione 20g de café moído. Despeje 50g de água quente em círculos e aguarde 45s para liberar os aromas.' },
      { time: '0:45 - 1:30', title: 'Primeiro Ataque Contínuo', instruction: 'Despeje suavemente água em movimentos circulares do centro para fora até atingir 180g. Mantenha o fluxo constante sem atingir as bordas de papel.' },
      { time: '1:30 - 2:30', title: 'Segundo Despeje Final', instruction: 'Complete o restante da água até 300g ou 320g. Deixe todo o café escorrer até a última gota limpa.' }
    ],
    baristaTip: 'Se não tiver termômetro, ferva a água mineral e aguarde 45 a 60 segundos com a tampa aberta para atingir exatos 92°C–94°C.'
  },
  {
    id: 'french-press',
    name: 'Prensa Francesa (French Press)',
    subtitle: 'Corpo denso e aveludado, preservando os óleos naturais do grão.',
    iconName: 'CupSoda',
    waterTemp: '93°C – 96°C',
    tempRange: [93, 96],
    ratio: '1:12 a 1:14 (25g de café para 350g de água)',
    grindSize: 'Grossa (lembra sal grosso)',
    totalTime: '4m00s a 4m30s',
    bestForBeaches: ['ilhabela', 'juquehy', 'boicucanga', 'toque-toque'],
    steps: [
      { time: '0:00 - 0:30', title: 'Escalde e Infusão Inicial', instruction: 'Escalde a jarra de vidro com água quente. Coloque 25g de café moído grosso. Despeje 350g de água a 94°C e mexa suavemente por 5 segundos com uma colher de madeira.' },
      { time: '0:30 - 4:00', title: 'Infusão Fechada', instruction: 'Coloque a tampa com o êmbolo no topo sem empurrar. Deixe em repouso absoluto por 4 minutos para extrair todos os óleos nobres.' },
      { time: '4:00 - 4:20', title: 'Prensagem Suave', instruction: 'Empurre o êmbolo lentamente até o fundo sem aplicar força excessiva. Sirva imediatamente para não sobre-extrair amargor.' }
    ],
    baristaTip: 'Nunca deixe o café pronto dentro da prensa após baixar o êmbolo, pois continuará extraindo amargor. Transfira para a xícara ou garrafa térmica.'
  },
  {
    id: 'aeropress',
    name: 'AeroPress (Método Invertido)',
    subtitle: 'Extração limpa e rápida sob pressão com equilíbrio perfeito de doçura e corpo.',
    iconName: 'Zap',
    waterTemp: '85°C – 88°C (Temperatura mais baixa garante extrema doçura)',
    tempRange: [85, 88],
    ratio: '1:12 a 1:14 (18g de café para 230g de água)',
    grindSize: 'Média-Fina (entre sal de cozinha e areia fina)',
    totalTime: '1m30s a 2m00s',
    bestForBeaches: ['maresias', 'pauba', 'juquehy', 'barra-do-sahy'],
    steps: [
      { time: '0:00 - 0:30', title: 'Posição Invertida', instruction: 'Monte a Aeropress de cabeça para baixo. Adicione 18g de café. Coloque 100g de água a 86°C e faça uma agitação vigorosa por 10 segundos.' },
      { time: '0:30 - 1:15', title: 'Completar e Aguardar', instruction: 'Adicione água até 230g. Coloque a tampa com filtro de papel escaldado e aguarde a infusão até 1:15.' },
      { time: '1:15 - 1:45', title: 'Virar e Pressionar', instruction: 'Vire a Aeropress sobre a caneca e pressione o êmbolo com peso do próprio corpo por 30 segundos até ouvir o chiado de ar.' }
    ],
    baristaTip: 'A água a 86°C na Aeropress elimina qualquer adstringência e destaca a doçura e as notas de chocolate e caramelo.'
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew Praiano (Café Gelado Caiçara)',
    subtitle: 'Super refrescante, baixa acidez, alta doçura e zero amargor para dias de praia.',
    iconName: 'Snowflake',
    waterTemp: 'Água mineral fria ou ambiente (15°C a 20°C)',
    tempRange: [15, 20],
    ratio: '1:8 para concentrado (ex: 100g de café para 800ml de água fria)',
    grindSize: 'Grossa (grossura de sal marinho rústico)',
    totalTime: '12h a 16h na geladeira',
    bestForBeaches: ['camburi', 'ilhabela', 'maresias', 'pauba'],
    steps: [
      { time: 'Preparo', title: 'Mistura em Recipiente de Vidro', instruction: 'Coloque o café moído grosso em uma jarra ou prensa francesa. Adicione água mineral fresca aos poucos, garantindo que todo o pó fique úmido.' },
      { time: '12h a 16h', title: 'Maceração a Frio', instruction: 'Tampe e guarde na geladeira por 12 a 16 horas. A extração a frio não solubiliza os ácidos agressivos do café.' },
      { time: 'Servir', title: 'Filtragem e Copo com Gelo', instruction: 'Filtre em filtro de papel ou coador de pano. Sirva em copo alto com muito gelo, uma rodela de laranja ou limão siciliano, ou com água de coco gelada.' }
    ],
    baristaTip: 'Experimente misturar 50% Cold Brew de Camburi + 50% Água de Coco gelada. É o drink oficial dos surfistas de São Sebastião!'
  },
  {
    id: 'moka',
    name: 'Moka / Cafeteira Italiana',
    subtitle: 'Denso, encorpado e potente como um espresso tradicional de fogão.',
    iconName: 'Flame',
    waterTemp: 'Água já pré-aquecida a 80°C na base (evita queimar o pó no fogo)',
    tempRange: [80, 85],
    ratio: 'Encher o filtro de metal sem compactar (aprox. 1:10)',
    grindSize: 'Média (nunca use fina de espresso para não entupir a válvula)',
    totalTime: '3m00s a 4m00s em fogo baixo',
    bestForBeaches: ['maresias', 'boicucanga', 'toque-toque'],
    steps: [
      { time: 'Preparo', title: 'Água Quente na Base', instruction: 'Coloque água mineral pré-aquecida na caldeira até a linha abaixo da válvula de segurança. Coloque uma colher de sopa de água fria na parte superior para o café não queimar ao subir.' },
      { time: 'Montagem', title: 'Filtro sem Apertar', instruction: 'Preencha o funil com café moído sem apertar ou compactar. Apenas nivele com os dedos.' },
      { time: 'Fogo Baixo', title: 'Extração Contínua', instruction: 'Leve ao fogo brando com a tampa aberta. Assim que a primeira cascata de café marrom dourado subir, desligue o fogo e feche a tampa.' }
    ],
    baristaTip: 'Colocar uma gotinha de água fria na câmara superior antes de levar ao fogo evita o gosto de café queimado.'
  },
  {
    id: 'espresso',
    name: 'Espresso Perfeito',
    subtitle: 'Concentração máxima, crema dourada densa e intensidade pura.',
    iconName: 'Gauge',
    waterTemp: '90°C – 93°C a 9 bar de pressão',
    tempRange: [90, 93],
    ratio: '1:2 (18g de café moído para 36g de bebida na xícara)',
    grindSize: 'Fina calibrada',
    totalTime: '25 a 30 segundos de extração',
    bestForBeaches: ['maresias', 'boicucanga', 'juquehy'],
    steps: [
      { time: '0s - 5s', title: 'Distribuição e Compactação', instruction: 'Pese 18g de pó fresco. Distribua uniformemente no porta-filtro e aplique 15kg de força reta com o tamper.' },
      { time: '5s - 10s', title: 'Pré-infusão', instruction: 'Engate o porta-filtro expurgado e inicie a bomba. O café deve começar a fluir como cauda de rato em fio contínuo e cor de avelã.' },
      { time: '10s - 28s', title: 'Extração e Crema', instruction: 'Interrompa aos 36g na balança (cerca de 27 segundos). A crema deve ser espessa, tigrada e persistente.' }
    ],
    baristaTip: 'Se a extração demorar menos de 20s, o café estará ácido e ralo (moa mais fino). Se demorar mais de 35s, ficará amargo (moa mais grosso).'
  }
];

export const QUICK_PROMPTS: QuickPrompt[] = [
  {
    id: 'praias-guide',
    label: '🏖️ Café de cada Praia',
    prompt: 'Quais são os cafés do São Seba Café e qual praia de São Sebastião corresponde a cada um?',
    category: 'praias',
    icon: 'MapPin'
  },
  {
    id: 'maresias-surf',
    label: '🏄 Café para Pós-Surf',
    prompt: 'Acabei de surfar em Maresias, qual café você me recomenda e com o que combinar?',
    category: 'momentos',
    icon: 'Waves'
  },
  {
    id: 'temperatura-agua',
    label: '🌡️ Temperatura da Água',
    prompt: 'Qual a temperatura ideal da água para preparar café coado V60, Prensa Francesa e Aeropress?',
    category: 'temperatura',
    icon: 'Thermometer'
  },
  {
    id: 'harmonizacao-doce',
    label: '🥐 Harmonização & Doces',
    prompt: 'Com que comidas ou quitutes caiçaras posso combinar o café de Juquehy e o de Camburi?',
    category: 'harmonizacao',
    icon: 'Utensils'
  },
  {
    id: 'preparo-prensa',
    label: '⏳ Como Fazer Prensa Francesa',
    prompt: 'Me ensina o passo a passo perfeito para preparar o café na Prensa Francesa com as proporções exatas?',
    category: 'preparo',
    icon: 'Clock'
  },
  {
    id: 'cold-brew-praia',
    label: '🧊 Cold Brew Gelado',
    prompt: 'Como preparar um Cold Brew bem refrescante para levar pra praia?',
    category: 'preparo',
    icon: 'Snowflake'
  },
  {
    id: 'por-do-sol',
    label: '🌅 Café para Pôr do Sol',
    prompt: 'Qual o melhor café para acompanhar o pôr do sol em Boiçucanga ou Juquehy?',
    category: 'momentos',
    icon: 'Sunset'
  },
  {
    id: 'iniciante-v60',
    label: '☕ Guia para Iniciantes',
    prompt: 'Sou iniciante em cafés especiais, qual café da São Seba eu devo escolher primeiro e como preparar?',
    category: 'iniciante',
    icon: 'Sparkles'
  }
];
