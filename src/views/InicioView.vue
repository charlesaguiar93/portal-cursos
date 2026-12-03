<template>
  <section class="pagina-inicio">
    <h1>Bem-vindo ao Portal de Cursos</h1>
    <p>
      Explore nossa trilha de formação em tecnologia, faça sua inscrição e acompanhe sua carga horária na área do aluno.
    </p>
    <RouterLink to="/cursos" class="btn-primario">Ver catálogo de cursos</RouterLink>
  </section>
</template>

<style scoped>
.pagina-inicio {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 14px;
}
h1 {
  margin: 0;
  font-size: 2rem;
  color: #1e293b;
}
p {
  margin: 0;
  color: #475569;
  max-width: 600px;
  line-height: 1.6;
}
.btn-primario {
  margin-top: 6px;
  background: #0f766e;
  color: #ffffff;
  text-decoration: none;
  padding: 10px 18px;
  border-radius: 8px;
  font-weight: 600;
}
.btn-primario:hover {
  background: #115e59;
}
</style>
