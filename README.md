# 🎓 Portal de Cursos — Vue.js 3 + Vue Router 4

Aplicação SPA de múltiplas páginas desenvolvida com Vue Router 4, contemplando parâmetros dinâmicos de rota, consultas sincronizadas na URL (`query`), estado compartilhado reativo (`reactive`), guarda de navegação (`beforeEach`), carregamento sob demanda (*lazy loading*) e página 404.

## Como Executar o Projeto
```bash
npm install
npm run dev
```

## Capturas de Tela
### 1. Lista de Cursos Filtrada com a URL Visível (`/cursos?busca=sql`)
![Lista filtrada](prints/print1-busca-url.png)

### 2. Redirecionamento para o Login ao Tentar Abrir a Minha Área
![Redirecionamento login](prints/print2-login.png)

### 3. Minha Área com Cursos Inscritos e Total de Horas
![Minha area](prints/print3-minha-area.png)

### 4. Página 404 para Endereço Inexistente
![Pagina 404](prints/print4-404.png)

## Perguntas de Reflexão
1. **Qual é a diferença entre um parâmetro de rota (`/cursos/3`) e uma consulta (`?busca=vue`)? Dê um exemplo de quando usar cada um.**
   O **parâmetro de rota** faz parte obrigatória do caminho da URL (`path: '/cursos/:id'`) e serve para identificar unicamente qual recurso abrir — por exemplo, exibir os detalhes do curso de ID `3`. Já a **consulta (`query`)** vem após o `?` (`route.query.busca`), é opcional e serve para filtrar, buscar ou ordenar uma listagem sem mudar a página — por exemplo, filtrar os cursos pelo termo `vue`.

2. **Explique o caminho completo de um usuário que, sem login, clica em "Quero me inscrever": quais páginas aparecem e quais trechos do código são executados?**
   Primeiro, o usuário está na `CursoDetalheView.vue` (`/cursos/3`) e clica no botão, disparando a função `inscrever()`. Como `sessao.usuario` está vazio, ela executa `router.push({ name: 'login', query: { voltar: route.fullPath } })`, levando o usuário para a `LoginView.vue` com `?voltar=/cursos/3` na URL. Ao preencher o nome e enviar o formulário, `fazerLogin()` salva o nome em `sessao.entrar(nome)` e executa `router.push(route.query.voltar || '/minha-area')`, retornando automaticamente para a `CursoDetalheView.vue` (`/cursos/3`), onde o usuário agora consegue concluir a inscrição.

3. **Como funciona a rota curinga da página 404? Por que ela não "rouba" os endereços que pertencem às outras rotas?**
   A rota `{ path: '/:caminho(.*)*', component: NaoEncontradoView }` usa uma expressão regular que casa com qualquer segmento de URL. Ela não rouba as rotas válidas porque o Vue Router avalia a lista `routes` de cima para baixo e para na primeira correspondência encontrada; como a rota curinga fica por último, ela só é acionada quando nenhum endereço anterior combinou.

4. **Por que a busca foi guardada na URL, e não em um `ref`? Que vantagem isso traz para o usuário?**
   Porque guardar o filtro na URL com `router.replace` preserva o estado da busca na própria barra de endereços: o usuário pode recarregar a página (`F5`), usar os botões de voltar/avançar do navegador ou copiar e compartilhar o link `/cursos?busca=sql` já abrindo a lista filtrada.

5. **Qual foi a maior dificuldade que você teve durante a atividade e como a resolveu?**
   A maior atenção foi integrar o retorno automático após o login (`?voltar=...`) tanto quando o usuário tenta acessar `/minha-area` pela guarda `beforeEach` quanto quando clica em *"Quero me inscrever"* na página de detalhes; a solução foi padronizar o parâmetro `query: { voltar: destino.fullPath }` nos dois fluxos e lê-lo no `router.push(route.query.voltar || '/minha-area')` da `LoginView`.
