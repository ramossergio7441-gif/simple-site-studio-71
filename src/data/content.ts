import { extraImages } from "./images";

export interface Decade {
  id: string;
  label: string;
  titulo: string;
  acontecimentos: string[];
  carros: string[];
  carroSlugs: string[];
  motores: string;
  design: string;
  tecnologias: string;
  curiosidade: string;
  imagem?: string;
}

export const decades: Decade[] = [
  {
    id: "1920",
    label: "Anos 1920",
    titulo: "A popularização do automóvel",
    acontecimentos: ["Ford Modelo T domina o mercado mundial graças à linha de montagem (introduzida em 1913).", "A Ford instala sua primeira linha de montagem no Brasil em 1919–1921, em São Paulo.", "Primeiras edições das 24 Horas de Le Mans (1923)."],
    carros: ["Ford Modelo T", "Ford Modelo A (1927)", "Bugatti Type 35", "Austin 7"],
    carroSlugs: [],
    motores: "Motores de 4 e 6 cilindros com válvulas laterais; potências modestas, raramente acima de 40 cv em carros populares.",
    design: "Carrocerias altas e retas, para-lamas separados, rodas de raios.",
    tecnologias: "Partida elétrica se difunde, carrocerias fechadas em aço ganham espaço.",
    curiosidade: "Em 1927 a produção do Modelo T terminou com mais de 15 milhões de unidades.",
  },
  {
    id: "1930",
    label: "Anos 1930",
    titulo: "Aerodinâmica e luxo",
    acontecimentos: ["A Grande Depressão leva várias marcas à falência.", "Surgem os primeiros carros com linhas aerodinâmicas, como o Chrysler Airflow (1934).", "Começa a produção do Volkswagen Tipo 1 (1938)."],
    carros: ["Chrysler Airflow", "Citroën Traction Avant", "Volkswagen Tipo 1", "Bugatti Type 57"],
    carroSlugs: ["volkswagen-beetle"],
    motores: "Popularização dos motores V8 com o Ford Flathead (1932).",
    design: "Formas mais arredondadas, grades inclinadas e para-lamas integrados.",
    tecnologias: "Tração dianteira e carroceria monobloco (Citroën Traction Avant, 1934).",
    curiosidade: "O Ford V8 de 1932 tornou o motor de oito cilindros acessível ao grande público.",
  },
  {
    id: "1940",
    label: "Anos 1940",
    titulo: "Guerra e reconstrução",
    acontecimentos: ["A Segunda Guerra interrompe a produção civil em muitos países.", "Fábricas passam a produzir veículos militares como o Jeep Willys.", "No pós-guerra, a produção do Fusca deslancha na Alemanha."],
    carros: ["Willys Jeep", "Volkswagen Tipo 1", "Citroën 2CV (1948)", "Land Rover (1948)"],
    carroSlugs: ["volkswagen-beetle"],
    motores: "Motores simples e robustos, priorizando a confiabilidade.",
    design: "Carrocerias de para-lamas integrados (\"ponton\") começam a aparecer no fim da década.",
    tecnologias: "Tração 4x4 se populariza com os veículos militares.",
    curiosidade: "O Jeep militar deu origem a toda uma família de utilitários civis, inclusive no Brasil.",
  },
  {
    id: "1950",
    label: "Anos 1950",
    titulo: "Era de ouro e nascimento da indústria brasileira",
    acontecimentos: ["Criação do GEIA (1956) impulsiona a indústria automobilística no Brasil.", "Volkswagen inicia a fabricação da Kombi no Brasil (1957) e do Fusca (1959).", "Nos EUA, cromados e rabos de peixe dominam o design."],
    carros: ["Chevrolet Bel Air", "Mercedes-Benz 300 SL", "Volkswagen Kombi", "Volkswagen Fusca"],
    carroSlugs: ["chevrolet-bel-air", "mercedes-benz-300-sl", "volkswagen-kombi", "volkswagen-fusca"],
    motores: "O V8 small-block Chevrolet (1955) e a injeção direta de gasolina (Mercedes 300 SL).",
    design: "Cromados, pintura em dois tons e rabos de peixe.",
    tecnologias: "Direção hidráulica e transmissões automáticas se tornam comuns nos EUA.",
    curiosidade: "O Chevrolet Bel Air 1957 é um dos carros mais restaurados do mundo.",
    imagem: extraImages.belAirParade,
  },
  {
    id: "1960",
    label: "Anos 1960",
    titulo: "Esportivos e muscle cars",
    acontecimentos: ["Lançamento do Ford Mustang (1964) cria os \"pony cars\".", "Jaguar E-Type (1961) e Porsche 911 (1963) redefinem os esportivos.", "No Brasil, chegam Opala (1968) e Corcel (1968)."],
    carros: ["Ford Mustang", "Chevrolet Camaro", "Jaguar E-Type", "Porsche 911", "Ferrari 250 GTO"],
    carroSlugs: ["ford-mustang", "chevrolet-camaro", "jaguar-e-type", "porsche-911-classico", "ferrari-250-gto", "chevrolet-impala"],
    motores: "Corrida por potência: V8 big-block e motores Hemi ultrapassam 400 hp.",
    design: "Capôs longos, traseiras curtas e linhas fastback.",
    tecnologias: "Freios a disco e suspensão independente chegam aos esportivos.",
    curiosidade: "O Mustang vendeu mais de 400 mil unidades em seu primeiro ano.",
    imagem: extraImages.camaroL72,
  },
  {
    id: "1970",
    label: "Anos 1970",
    titulo: "Crise do petróleo e o álcool",
    acontecimentos: ["Crises do petróleo de 1973 e 1979 mudam as prioridades.", "O Brasil cria o Proálcool (1975); o Fiat 147 a álcool chega em 1979.", "Chevette, Brasília, Maverick e Fiat 147 marcam o mercado nacional."],
    carros: ["Fiat 147", "Chevrolet Chevette", "VW Brasília", "Ford Maverick", "Dodge Charger"],
    carroSlugs: ["fiat-147", "chevrolet-chevette", "volkswagen-brasilia", "ford-maverick", "dodge-dart", "chevrolet-caravan"],
    motores: "Motores menores e mais econômicos; nos EUA, a potência cai por normas de emissões.",
    design: "Linhas retas, em cunha, e para-choques maiores.",
    tecnologias: "Catalisadores nos EUA, motores a etanol no Brasil e popularização do turbo (Porsche 930).",
    curiosidade: "O Fiat 147 foi o primeiro carro de série movido a álcool do mundo.",
    imagem: extraImages.opalaBlack,
  },
  {
    id: "1980",
    label: "Anos 1980",
    titulo: "Eletrônica e eficiência",
    acontecimentos: ["Injeção eletrônica substitui o carburador em muitos mercados.", "No Brasil, carros a álcool chegam a dominar as vendas.", "Fim da produção do Fusca nacional (1986)."],
    carros: ["Chevrolet Opala Diplomata", "Ford Corcel II", "Porsche 911 Carrera 3.2"],
    carroSlugs: ["chevrolet-opala", "ford-corcel"],
    motores: "Injeção eletrônica, comando no cabeçote e mais válvulas por cilindro.",
    design: "Linhas retas e aerodinâmicas, faróis retangulares.",
    tecnologias: "Freios ABS e primeiros airbags em carros de luxo.",
    curiosidade: "Em meados da década, a maioria dos carros vendidos no Brasil era movida a álcool.",
    imagem: extraImages.porscheRsr,
  },
  {
    id: "1990",
    label: "Anos 1990",
    titulo: "Abertura do mercado e despedidas",
    acontecimentos: ["Abertura às importações no Brasil (1990).", "Fim do Opala (1992) e do Chevette (1993).", "O Fusca volta a ser fabricado (1993–1996)."],
    carros: ["Volkswagen Fusca Itamar", "Chevrolet Omega", "Fiat Uno Mille"],
    carroSlugs: ["volkswagen-fusca"],
    motores: "Carros populares 1.0 ganham incentivo fiscal no Brasil.",
    design: "Formas arredondadas e \"bolha\".",
    tecnologias: "Injeção eletrônica se torna padrão; airbag e ABS se popularizam.",
    curiosidade: "O incentivo aos carros 1.0 em 1993 trouxe de volta o Fusca às concessionárias.",
    imagem: extraImages.kombiT2,
  },
];

export interface Curiosity {
  id: string;
  titulo: string;
  pergunta: string;
  conteudo: string[];
  imagem: string | undefined;
  carroSlug?: string;
}

export const curiosities: Curiosity[] = [
  {
    id: "origem-fusca",
    pergunta: "Qual foi a origem do Volkswagen Fusca?",
    titulo: "O carro do povo",
    conteudo: [
      "O Fusca nasceu como Volkswagen Tipo 1, projetado por Ferdinand Porsche na Alemanha dos anos 1930 para ser um carro barato e robusto.",
      "No Brasil, foi fabricado a partir de 1959 e se tornou o carro mais popular do país por décadas.",
    ],
    imagem: undefined,
    carroSlug: "volkswagen-fusca",
  },
  {
    id: "fama-opala",
    pergunta: "Por que o Chevrolet Opala ficou tão famoso no Brasil?",
    titulo: "Conforto, seis cilindros e Stock Car",
    conteudo: [
      "Primeiro carro de passeio da GM no país, o Opala unia conforto, robustez e o motor de seis cilindros.",
      "Foi táxi, viatura, carro oficial e estrela da primeira temporada da Stock Car, em 1979.",
    ],
    imagem: extraImages.opalaBlack,
    carroSlug: "chevrolet-opala",
  },
  {
    id: "historia-mustang",
    pergunta: "Qual a história do Ford Mustang?",
    titulo: "O nascimento dos pony cars",
    conteudo: [
      "Lançado em abril de 1964 na Feira Mundial de Nova York, o Mustang combinava visual esportivo e preço acessível.",
      "O sucesso imediato criou uma categoria inteira e obrigou rivais como a Chevrolet a responder com o Camaro.",
    ],
    imagem: extraImages.mustangShow,
    carroSlug: "ford-mustang",
  },
  {
    id: "icones-mundiais",
    pergunta: "Quais carros antigos se tornaram ícones mundiais?",
    titulo: "Lendas sobre rodas",
    conteudo: [
      "Fusca, Mustang, Porsche 911, Jaguar E-Type, Mercedes-Benz 300 SL e Ferrari 250 GTO estão entre os carros mais lembrados do século XX.",
      "Cada um marcou sua época por inovação técnica, design ou impacto cultural.",
    ],
    imagem: extraImages.eTypeDash,
  },
  {
    id: "sem-direcao-hidraulica",
    pergunta: "Como eram os automóveis antes da direção hidráulica?",
    titulo: "Força nos braços",
    conteudo: [
      "Até os anos 1950, a direção era totalmente mecânica. Para compensar o esforço, os carros grandes usavam volantes de diâmetro enorme e caixas de direção com muitas voltas de batente a batente.",
      "A direção hidráulica se popularizou nos carros americanos a partir dos anos 1950 e só se tornou comum nos carros brasileiros décadas depois.",
    ],
    imagem: extraImages.impalaGypsy,
  },
  {
    id: "evolucao-motores",
    pergunta: "Como evoluíram os motores ao longo das décadas?",
    titulo: "Do carburador à injeção",
    conteudo: [
      "Os motores evoluíram das válvulas laterais para o comando no cabeçote, do carburador para a injeção eletrônica e da refrigeração a ar para a refrigeração a água.",
      "No Brasil, o grande marco foi o motor a álcool, que estreou em série no Fiat 147 em 1979.",
    ],
    imagem: extraImages.porscheRsr,
  },
  {
    id: "mais-populares",
    pergunta: "Quais foram os carros mais populares de cada época?",
    titulo: "Os reis das ruas",
    conteudo: [
      "Anos 1920: Ford Modelo T. Anos 1950 e 1960: Fusca no Brasil e Chevrolet nos EUA. Anos 1970 e 1980: Fusca, Chevette, Corcel e Passat disputavam as ruas brasileiras.",
      "A Kombi, por sua vez, foi o utilitário mais duradouro, com 56 anos de produção no país.",
    ],
    imagem: extraImages.kombiLast,
  },
];
