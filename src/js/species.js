import { createModelViewer } from './viewer3d.js';

export const dinosaurs = {
    herrerasaurus: {
        name: 'Herrerasaurus',
        period: 'triassico',
        age: 'Triássico Superior',
        diet: 'Carnívoro',
        size: 'Aproximadamente 4 a 6 metros',
        description:
            'Um dos primeiros dinossauros conhecidos. Era um predador ágil que viveu na região que hoje corresponde à Argentina.',
        curiosity:
            'Seu nome significa lagarto de Herrera, em homenagem ao descobridor de fósseis na região de Ischigualasto.',
        fossil:
            'Seus fósseis foram encontrados na Formação Ischigualasto, na Argentina.'
    },

    coelophysis: {
        name: 'Coelophysis',
        period: 'triassico',
        age: 'Triássico Superior',
        diet: 'Carnívoro',
        size: 'Aproximadamente 2 a 3 metros',
        description:
            'Um dinossauro pequeno e leve, com corpo esguio e pernas adaptadas para correr.',
        curiosity:
            'É conhecido por fósseis encontrados em grande quantidade no sítio de Ghost Ranch, nos Estados Unidos.',
        fossil:
            'Seus fósseis são especialmente conhecidos no estado do Novo México, Estados Unidos.'
    },

    plateosaurus: {
        name: 'Plateosaurus',
        period: 'triassico',
        age: 'Triássico Superior',
        diet: 'Herbívoro',
        size: 'Aproximadamente 5 a 10 metros',
        description:
            'Um dos primeiros grandes dinossauros herbívoros. Possuía pescoço relativamente longo e podia se deslocar sobre duas ou quatro pernas.',
        curiosity:
            'Seus fósseis ajudam os pesquisadores a compreender a evolução dos grandes dinossauros herbívoros.',
        fossil:
            'Fósseis foram encontrados em diferentes regiões da Europa, especialmente na Alemanha e na Suíça.'
    },

    diplodocus: {
        name: 'Diplodocus',
        period: 'jurassico',
        age: 'Jurássico Superior',
        diet: 'Herbívoro',
        size: 'Aproximadamente 24 a 26 metros',
        description:
            'Um enorme dinossauro saurópode quadrúpede, conhecido por seu pescoço muito longo e sua cauda extremamente comprida e fina. Seus dentes ficavam concentrados na parte frontal da boca, sendo adaptados para arrancar folhas da vegetação.',
        curiosity:
            'Seu nome significa "dupla viga", uma referência aos ossos especiais encontrados na parte inferior de sua cauda.',
        fossil:
            'Seus fósseis foram encontrados principalmente na Formação Morrison, no oeste dos Estados Unidos, uma região rica em registros de dinossauros do Jurássico.'
    },

    stegosaurus: {
        name: 'Stegosaurus',
        period: 'jurassico',
        age: 'Jurássico Superior',
        diet: 'Herbívoro',
        size: 'Aproximadamente 7 a 9 metros',
        description:
            'Herbívoro quadrúpede conhecido pelas grandes placas ósseas ao longo das costas e pelos espinhos na cauda.',
        curiosity:
            'As placas nas costas e os espinhos da cauda são algumas de suas características mais marcantes.',
        fossil:
            'Seus fósseis são conhecidos principalmente na região oeste dos Estados Unidos.'
    },

    allosaurus: {
        name: 'Allosaurus',
        period: 'jurassico',
        age: 'Jurássico Superior',
        diet: 'Carnívoro',
        size: 'Aproximadamente 8 a 10 metros',
        description:
            'Um grande predador bípede que viveu durante o Jurássico Superior. Possuía dentes serrilhados e crânio robusto.',
        curiosity:
            'Foi um dos principais predadores de seu ecossistema.',
        fossil:
            'Muitos fósseis foram encontrados na Formação Morrison, nos Estados Unidos.'
    },

    tyrannosaurus: {
        name: 'Tyrannosaurus rex',
        period: 'cretaceo',
        age: 'Cretáceo Superior',
        diet: 'Carnívoro',
        size: 'Aproximadamente 12 a 13 metros',
        description:
            'Um dos maiores dinossauros carnívoros terrestres conhecidos. Possuía crânio robusto, dentes grandes e membros anteriores curtos.',
        curiosity:
            'Sua mordida era extremamente poderosa e seus braços, embora pequenos, possuíam dois dedos.',
        fossil:
            'Fósseis foram encontrados principalmente no oeste da América do Norte, incluindo Estados Unidos e Canadá.'
    },

    triceratops: {
        name: 'Triceratops',
        period: 'cretaceo',
        age: 'Cretáceo Superior',
        diet: 'Herbívoro',
        size: 'Aproximadamente 8 a 9 metros',
        description:
            'Um dinossauro herbívoro quadrúpede reconhecido por seus três chifres faciais e pela grande estrutura óssea atrás do crânio.',
        curiosity:
            'Seu crânio podia representar uma parte considerável do comprimento total do animal.',
        fossil:
            'Seus fósseis são conhecidos principalmente nos Estados Unidos e no Canadá.'
    },

    spinosaurus: {
        name: 'Spinosaurus',
        period: 'cretaceo',
        age: 'Cretáceo Médio',
        diet: 'Carnívoro, com forte associação a ambientes aquáticos',
        size: 'Estimativas variam; alguns estudos sugerem mais de 14 metros',
        description:
            'Um grande dinossauro predador com focinho alongado, dentes cônicos e uma estrutura semelhante a uma vela nas costas.',
        curiosity:
            'É conhecido por adaptações relacionadas à captura de presas em ambientes aquáticos.',
        fossil:
            'Seus fósseis são conhecidos principalmente no norte da África.'
    }
};

export function renderDinosaur(id) {
    const dino = dinosaurs[id];

    if (!dino) {
        return '<section class="museum-content"><h1>Dinossauro não encontrado</h1></section>';
    }

    return `
    <section class="museum-content species-page">

      <button class="back-button" data-back-period="${dino.period}">
        ← Voltar aos dinossauros
      </button>

      <span class="eyebrow">FICHA DO DINOSSAURO / ${dino.age.toUpperCase()}</span>

      <h1>${dino.name}</h1>

      <p class="species-description">${dino.description}</p>

      <div class="species-info">
        <div>
          <span>ALIMENTAÇÃO</span>
          <strong>${dino.diet}</strong>
        </div>

        <div>
          <span>PERÍODO</span>
          <strong>${dino.age}</strong>
        </div>

        <div>
          <span>COMPRIMENTO</span>
          <strong>${dino.size}</strong>
        </div>
      </div>

      <h2 class="section-title">Conheça este dinossauro</h2>

      <div class="model-comparison">

        <article class="model-panel">
          <div class="model-heading">
            <span>01 / RECONSTRUÇÃO</span>
            <h3>Animal vivo</h3>
          </div>

          <div
            class="model-placeholder"
            id="living-model-${id}"
          >
            <p>Modelo 3D do dinossauro</p>
            <small>Preparado para visualização interativa</small>
          </div>
        </article>

        <article class="model-panel">
          <div class="model-heading">
            <span>02 / PALEONTOLOGIA</span>
            <h3>Esqueleto fóssil</h3>
          </div>

          <div
            class="model-placeholder fossil-placeholder"
            id="fossil-model-${id}"
          >
            <p>Modelo 3D do esqueleto</p>
            <small>Preparado para visualização interativa</small>
          </div>
        </article>

      </div>

      <div class="fossil-information">
        <span class="eyebrow">REGISTRO PALEONTOLÓGICO</span>
        <h2>O que seus fósseis revelam?</h2>
        <p>${dino.fossil}</p>
      </div>

      <div class="curiosity-panel">
        <span class="eyebrow">VOCÊ SABIA?</span>
        <p>${dino.curiosity}</p>
      </div>

    </section>
  `;
}

// Inicializa os visualizadores depois que a ficha aparece na tela
export function initializeDinosaurViewers(id) {
  const livingContainer = document.querySelector(`#living-model-${id}`);
  const fossilContainer = document.querySelector(`#fossil-model-${id}`);

  if (!livingContainer || !fossilContainer) return;

  if (id === 'tyrannosaurus') {
    createModelViewer(
      livingContainer,
      '/models/tyrannosaurus-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/tyrannosaurus-esqueleto/scene.gltf'
    );
  }

  if (id === 'triceratops') {
    createModelViewer(
      livingContainer,
      '/models/triceratops-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/triceratops-esqueleto/scene.gltf'
    );
  }

  if (id === 'spinosaurus') {
    createModelViewer(
      livingContainer,
      '/models/spinosaurus-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/spinosaurus-esqueleto/scene.gltf'
    );
  }

  if (id === 'diplodocus') {
    createModelViewer(
      livingContainer,
      '/models/diplo-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/diplo-esqueleto/scene.gltf'
    );
  }

  if (id === 'stegosaurus') {
    createModelViewer(
      livingContainer,
      '/models/stego-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/stego-esqueleto/scene.gltf'
    );
  }

  if (id === 'allosaurus') {
    createModelViewer(
      livingContainer,
      '/models/allo-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/allo-esqueleto/scene.gltf'
    );
  }

  if (id === 'herrerasaurus') {
    createModelViewer(
      livingContainer,
      '/models/herrera-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/herrera-esqueleto/scene.gltf'
    );
  }

  if (id === 'plateosaurus') {
    createModelViewer(
      livingContainer,
      '/models/plateo-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/plateo-esqueleto/scene.gltf'
    );
  }

  if (id === 'coelophysis') {
    createModelViewer(
      livingContainer,
      '/models/coelo-vivo/scene.gltf'
    );

    createModelViewer(
      fossilContainer,
      '/models/coelo-esqueleto/scene.gltf'
    );
  }
  
}