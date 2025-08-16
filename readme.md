# Podcast Manager - README

![Podcast Manager Demo](https://via.placeholder.com/800x400?text=Podcast+Manager+Screenshot)

## Descrição do Projeto
O Podcast Manager é uma aplicação no estilo Netflix que centraliza episódios de podcasts em vídeo, organizando-os por categorias. A plataforma permite que os usuários descubram e assistam a podcasts de diferentes áreas como saúde, esporte, mentalidade, humor e muito mais.

## Principais Funcionalidades
- 📺 Listagem de episódios organizados por categorias
- 🔍 Filtragem de episódios por nome de podcast
- 🎬 Exibição de capas e links diretos para os vídeos
- 🏷️ Organização por múltiplas categorias por episódio

## Tecnologias Utilizadas

### Principais Tecnologias
[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)  
Ambiente de execução JavaScript server-side

[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)  
Linguagem com tipagem estática para JavaScript

### Ferramentas de Desenvolvimento
[![TSX](https://img.shields.io/badge/TSX-3178C6?logo=typescript&logoColor=white)](https://github.com/esbuild-kit/tsx)  
Runtime para execução direta de TypeScript

[![TSUP](https://img.shields.io/badge/TSUP-3178C6?logo=typescript&logoColor=white)](https://tsup.egoist.dev/)  
Empacotador zero-config para TypeScript

### Comandos Essenciais
| Comando | Função | Exemplo de Uso |
|---------|--------|----------------|
| `npm run start:dev` | Inicia servidor de desenvolvimento | `npm run start:dev` |
| `npm run start:watch` | Desenvolvimento com recarga automática | `npm run start:watch` |
| `npm run dist` | Cria build de produção | `npm run dist` |
| `npm run start:dist` | Executa build de produção | `npm run start:dist` |

## Estrutura do Projeto
```
src/
├── controllers/
│   └── podcasts-controller.ts
├── routes/
│   └── routes.ts
├── utils/
│   └── http-methods.ts
└── app.ts
```

## Como Executar o Projeto

### Pré-requisitos
- Node.js (v14 ou superior)
- npm (v6 ou superior)

### Passo a Passo
1. Clone o repositório:
```bash
git clone https://github.com/elvis-in-tech/nodejs-ts-webapi-without-frameworks-podcast-manager.git
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor:
```bash
npm run start:dev
```

4. Acesse os endpoints:
- http://localhost:3333/api/list
- http://localhost:3333/api/episode?p=nome_do_podcast

## Endpoints da API

### Listar todos os episódios
**GET** `/api/list`

**Exemplo de Resposta:**
```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "5DaLlqP-8uI",
    "cover": "https://i.ytimg.com/vi/5DaLlqP-8uI/hqdefault.jpg",
    "link": "https://www.youtube.com/watch?v=5DaLlqP-8uI",
    "categories": ["saúde", "esporte", "bodybuilder"]
  },
  {
    "podcastName": "flow",
    "episode": "RUBENS BARRICHELLO - Flow #339",
    "videoId": "4KDGTdiOV4I",
    "cover": "https://i.ytimg.com/vi/4KDGTdiOV4I/hqdefault.jpg",
    "link": "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    "categories": ["esporte", "corrida"]
  }
]
```

### Filtrar episódios por podcast
**GET** `/api/episode?p=nome_do_podcast`

**Exemplo de Requisição:**
```
http://localhost:3333/api/episode?p=flow
```

**Exemplo de Resposta:**
```json
[
  {
    "podcastName": "flow",
    "episode": "CBUM - Flow #319",
    "videoId": "5DaLlqP-8uI",
    "cover": "https://i.ytimg.com/vi/5DaLlqP-8uI/hqdefault.jpg",
    "link": "https://www.youtube.com/watch?v=5DaLlqP-8uI",
    "categories": ["saúde", "esporte", "bodybuilder"]
  }
]
```
### podcasts-controller.ts (Lógica de Negócios)
```typescript
import { IncomingMessage, ServerResponse } from "http";

// Dados de exemplo (em produção viriam de um banco de dados)
const episodes = [
  {
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "5DaLlqP-8uI",
    cover: "https://i.ytimg.com/vi/5DaLlqP-8uI/hqdefault.jpg",
    link: "https://www.youtube.com/watch?v=5DaLlqP-8uI",
    categories: ["saúde", "esporte", "bodybuilder"],
  },
  // ... outros episódios
];

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(episodes));
};

export const getFilterEpisodes = async (req: IncomingMessage, res: ServerResponse) => {
  const podcastName = new URL(req.url!, `http://${req.headers.host}`)
    .searchParams.get("p")
    ?.toLowerCase();

  const filteredEpisodes = episodes.filter(
    episode => episode.podcastName.toLowerCase() === podcastName
  );

  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify(filteredEpisodes));
};
```

## Próximos Passos (Roadmap)
- [ ] Implementar banco de dados para armazenamento dos podcasts
- [ ] Adicionar sistema de autenticação de usuários
- [ ] Desenvolver interface front-end (React)
- [ ] Implementar funcionalidade de favoritos
- [ ] Adicionar recomendações personalizadas

## Como Contribuir
1. Faça um fork do projeto
2. Crie uma branch com sua feature (`git checkout -b feature/awesome-feature`)
3. Faça commit das suas alterações (`git commit -m 'Add awesome feature'`)
4. Faça push para a branch (`git push origin feature/awesome-feature`)
5. Abra um Pull Request

## Licença
Este projeto está licenciado sob a [MIT License](LICENSE).

---

**Desenvolvido com ❤️ por ElvisInTech**  
[![GitHub](https://img.shields.io/badge/GitHub-Repositório-181717?style=flat&logo=github)](https://github.com/seu-usuario)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Perfil-0077B5?style=flat&logo=linkedin)](https://linkedin.com/in/seu-perfil)