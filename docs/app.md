# Podcast Manager

### Descrição

App no estilo Netflix para centralizar difentes epsódios de podcasts separados por categoria.

### Domínio

Podcasts feitos em vídeos.

### Features

- Listar os episódios de podcastas em sessões de categorias
  Exemplos:saúde, bodybuilder, mentalidade, humor, ...
- Filtrar os episódios por nome de podcast

### Como o software será feito

#### Feature 1

listar os episódios em sessões de categorias

### Como vou implementar

GET: retorna lista de episódios

response:

```js
[
  {
    podcastName: "flow",
    episode: "CBUM - Flow #319",
    videoId: "5DaLlqP-8uI",
    cover:
      "https://i.ytimg.com/vi/5DaLlqP-8uI/hqdefault.jpg?s…BACGAY4AUAB&rs=AOn4CLB62Y4G535bDKhnrDGARQkeMscxuQ",
    link: "https://www.youtube.com/watch?v=5DaLlqP-8uI",
    categories: ["saúde", "esporte", "bodybuilder"],
  },
  {
    podcastName: "flow",
    episode: "RUBENS BARRICHELLO - Flow #339",
    videoId: "4KDGTdiOV4I",
    cover:
      "https://i.ytimg.com/vi/4KDGTdiOV4I/hqdefault.jpg?s…BACGAY4AUAB&rs=AOn4CLCK7cVvjuRJfCI_3e-Vfy3FIruOpw",
    link: "https://www.youtube.com/watch?v=4KDGTdiOV4I",
    categories: ["esporte", "corrida"],
  }
];
```
GET: retorna uma lista de episódios baseda no nome do podcast enviado pelo client.
