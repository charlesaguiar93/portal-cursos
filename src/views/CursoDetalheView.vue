<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { buscarCurso } from '../dados/cursos.js'
import { sessao } from '../sessao.js'

const props = defineProps({
  id: { type: String, required: true }
})

const route = useRoute()
const router = useRouter()

const curso = computed(() => buscarCurso(props.id))
const jaInscrito = computed(() =>
  curso.value ? sessao.inscricoes.includes(curso.value.id) : false
)

function inscrever() {
  if (!sessao.usuario) {
    router.push({ name: 'login', query: { voltar: route.fullPath } })
    return
  }
  sessao.inscrever(curso.value.id)
  router.push('/minha-area')
}
</script>

<template>
  <section class="detalhe">
    <RouterLink to="/cursos" class="voltar">← Voltar para cursos</RouterLink>

    <div v-if="!curso" class="nao-encontrado">
      <h1>Curso não encontrado</h1>
      <p>O curso solicitado não existe ou foi removido do catálogo.</p>
    </div>

    <article v-else class="card-detalhe">
      <span class="badge">{{ curso.area }} · {{ curso.nivel }} · {{ curso.horas }} h</span>
      <h1>{{ curso.titulo }}</h1>
      <p class="descricao">{{ curso.descricao }}</p>

      <button
        type="button"
        class="btn-inscrever"
        :disabled="jaInscrito"
        @click="inscrever"
      >
        {{ jaInscrito ? '✓ Você já está inscrito neste curso' : 'Quero me inscrever' }}
      </button>
    </article>
  </section>
</template>

<style scoped>
.detalhe {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.voltar {
  color: #0f766e;
  text-decoration: none;
  font-weight: 600;
}
.nao-encontrado,
.card-detalhe {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  max-width: 680px;
}
.badge {
  background: #ccfbf1;
  color: #0f766e;
  font-size: 0.82rem;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 6px;
}
h1 {
  margin: 12px 0 8px;
  font-size: 1.75rem;
  color: #1e293b;
}
.descricao {
  margin: 0 0 20px;
  color: #334155;
  line-height: 1.6;
}
.btn-inscrever {
  background: #0f766e;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 11px 20px;
  font-size: 0.96rem;
  font-weight: 600;
  cursor: pointer;
}
.btn-inscrever:hover:not(:disabled) {
  background: #115e59;
}
.btn-inscrever:disabled {
  background: #94a3b8;
  cursor: default;
}
</style>
