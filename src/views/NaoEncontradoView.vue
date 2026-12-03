<template>
  <section class="pagina-404">
    <h1>404 — Página não encontrada</h1>
    <p>O endereço acessado não existe no Portal de Cursos.</p>
    <RouterLink to="/" class="btn-voltar">Voltar para o início</RouterLink>
  </section>
</template>

<style scoped>
.pagina-404 {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 1.9rem;
  color: #1e293b;
}
p {
  margin: 0;
  color: #475569;
}
.btn-voltar {
  background: #0f766e;
  color: #ffffff;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
}
</style>
