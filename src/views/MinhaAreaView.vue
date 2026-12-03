<script setup>
import { computed } from 'vue'
import { sessao } from '../sessao.js'
import { buscarCurso } from '../dados/cursos.js'

const cursosInscritos = computed(() =>
  sessao.inscricoes.map((id) => buscarCurso(id)).filter(Boolean)
)

const totalHoras = computed(() =>
  cursosInscritos.value.reduce((soma, c) => soma + c.horas, 0)
)
</script>

<template>
  <section class="minha-area">
    <h1>Minha área</h1>
    <p>Aluno: {{ sessao.usuario }}</p>

    <p v-if="cursosInscritos.length === 0" class="sem-cursos">
      Você ainda não se inscreveu em nenhum curso.
      <RouterLink to="/cursos">Explorar cursos</RouterLink>.
    </p>

    <template v-else>
      <ul class="lista-inscritos">
        <li v-for="curso in cursosInscritos" :key="curso.id">
          <RouterLink :to="`/cursos/${curso.id}`">{{ curso.titulo }}</RouterLink>
          ({{ curso.horas }} h)
        </li>
      </ul>

      <p>Total: {{ totalHoras }} horas de estudo.</p>
    </template>
  </section>
</template>

<style scoped>
.minha-area {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 2rem;
  color: #1e293b;
}
p {
  margin: 0;
  font-size: 1rem;
  color: #1e293b;
}
.lista-inscritos {
  margin: 4px 0;
  padding-left: 22px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.lista-inscritos a {
  color: #2563eb;
  text-decoration: underline;
}
</style>
