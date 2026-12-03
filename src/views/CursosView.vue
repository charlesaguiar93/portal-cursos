<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { cursos } from '../dados/cursos.js'

const route = useRoute()
const router = useRouter()

const busca = computed({
  get: () => route.query.busca || '',
  set: (valor) => router.replace({ query: valor ? { busca: valor } : {} })
})

const cursosFiltrados = computed(() => {
  const termo = busca.value.trim().toLowerCase()
  if (!termo) return cursos
  return cursos.filter(
    (c) =>
      c.titulo.toLowerCase().includes(termo) ||
      c.area.toLowerCase().includes(termo)
  )
})
</script>

<template>
  <section class="pagina-cursos">
    <h1>Cursos disponíveis</h1>

    <input
      v-model="busca"
      type="text"
      class="campo-busca"
      placeholder="Buscar curso por título ou área (ex: sql, vue)..."
    />

    <p v-if="cursosFiltrados.length === 0" class="vazio">
      Nenhum curso encontrado para "{{ busca }}".
    </p>

    <div v-else class="grade-cursos">
      <article v-for="curso in cursosFiltrados" :key="curso.id" class="card-curso">
        <span class="badge">{{ curso.area }} · {{ curso.nivel }}</span>
        <h2>{{ curso.titulo }}</h2>
        <p class="horas">Carga horária: {{ curso.horas }} h</p>
        <RouterLink :to="`/cursos/${curso.id}`" class="link-detalhe">
          Ver detalhes →
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<style scoped>
.pagina-cursos {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
h1 {
  margin: 0;
  font-size: 1.9rem;
  color: #1e293b;
}
.campo-busca {
  max-width: 440px;
  padding: 10px 14px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
  background: #ffffff;
}
.vazio {
  color: #64748b;
}
.grade-cursos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
.card-curso {
  background: #ffffff;
  border-radius: 12px;
  padding: 18px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.badge {
  align-self: flex-start;
  background: #ccfbf1;
  color: #0f766e;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 3px 9px;
  border-radius: 6px;
}
h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #1e293b;
}
.horas {
  margin: 0;
  font-size: 0.9rem;
  color: #64748b;
}
.link-detalhe {
  margin-top: auto;
  padding-top: 8px;
  color: #0f766e;
  font-weight: 600;
  text-decoration: none;
}
.link-detalhe:hover {
  text-decoration: underline;
}
@media (max-width: 820px) {
  .grade-cursos {
    grid-template-columns: 1fr;
  }
}
</style>
