export const cursos = [
  {
    id: 1,
    titulo: 'Lógica de Programação com JavaScript',
    area: 'Programação',
    horas: 20,
    nivel: 'Iniciante',
    descricao: 'Aprenda variáveis, estruturas condicionais, laços de repetição, funções e manipulação de arrays do zero.'
  },
  {
    id: 2,
    titulo: 'Frontend Moderno com Vue.js 3',
    area: 'Frontend',
    horas: 32,
    nivel: 'Intermediário',
    descricao: 'Domine Composition API, reatividade com ref e computed, componentes, props, eventos e Vue Router.'
  },
  {
    id: 3,
    titulo: 'Banco de dados com SQL',
    area: 'Dados',
    horas: 24,
    nivel: 'Iniciante',
    descricao: 'Modelagem relacional, criação de tabelas, chaves primárias e estrangeiras, consultas com JOIN e agregações.'
  },
  {
    id: 4,
    titulo: 'APIs REST com Node.js e Express',
    area: 'Backend',
    horas: 28,
    nivel: 'Intermediário',
    descricao: 'Construa servidores HTTP, rotas CRUD, middlewares de validação e integração com bancos relacionais.'
  },
  {
    id: 5,
    titulo: 'HTML5, CSS3 e Bootstrap Responsivo',
    area: 'Frontend',
    horas: 18,
    nivel: 'Iniciante',
    descricao: 'Estruture páginas semânticas, layouts responsivos com Flexbox e Grid e componentes estilizados.'
  },
  {
    id: 6,
    titulo: 'Containers na Prática com Docker',
    area: 'DevOps',
    horas: 16,
    nivel: 'Avançado',
    descricao: 'Empacote aplicações, crie imagens com Dockerfile e orquestre múltiplos serviços com Docker Compose.'
  }
]

export function buscarCurso(id) {
  return cursos.find((c) => c.id === Number(id))
}
