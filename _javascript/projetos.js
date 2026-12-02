// ===== FONTE DE DADOS DOS PROJETOS =====
// O filtro, os botões e os cards são gerados a partir daqui (ver filtro-projetos.js).

// Categorias: a chave é usada nos projetos, o valor é o texto exibido.
// Uma categoria nova aparece automaticamente no filtro.
const CATEGORIAS = {
  web: "Web",
  backend: "Back-End",
};

const projetos = [

  {
    id: 1,
    titulo: "Simulador de Lutas",
    categoria: "backend",
    descricao: "Simulador de combates inspirado no UFC, desenvolvido em Java utilizando conceitos de Programação Orientada a Objetos (POO).",
    tecnologias: ["Java"],
    link: { texto: "Ver no GitHub", url: "https://github.com/gabrielAndrade01/simulador-luta" }
  },
  
  {
    id: 2,
    titulo: "Simulador de escalonamento FIFO",
    categoria: "backend",
    descricao: "Simulador de escalonamento de processos do tipo First In First Out (FIFO), desenvolvido em Java.",
    tecnologias: ["Java"],
    link: { texto: "Ver no GitHub", url: "https://github.com/gabrielAndrade01/simulador-escalonamento-fifo" }
  }

];

Object.freeze(projetos);
projetos.forEach((projeto) => Object.freeze(projeto));