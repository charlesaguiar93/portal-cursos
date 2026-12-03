<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { sessao } from '../sessao.js'

const route = useRoute()
const router = useRouter()

const nome = ref('')
const erro = ref('')

function fazerLogin() {
  if (nome.value.trim().length < 2) {
    erro.value = 'Informe o nome do aluno para entrar.'
    return
  }
  sessao.entrar(nome.value)
  router.push(route.query.voltar || '/minha-area')
}
</script>

<template>
  <section class="card-login">
    <h1>Entrar no Portal</h1>
    <p class="sub">Digite seu nome para acessar sua área e se inscrever nos cursos.</p>

    <form class="form-login" @submit.prevent="fazerLogin">
      <input
        v-model="nome"
        type="text"
        class="campo-nome"
        placeholder="Nome do aluno (ex: Ana)"
      />
      <p v-if="erro" class="erro">{{ erro }}</p>
      <button type="submit" class="btn-entrar">Entrar</button>
    </form>
  </section>
</template>

<style scoped>
.card-login {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
h1 {
  margin: 0;
  font-size: 1.6rem;
  color: #1e293b;
}
.sub {
  margin: 0;
  font-size: 0.92rem;
  color: #64748b;
}
.form-login {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.campo-nome {
  padding: 10px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 0.95rem;
}
.erro {
  margin: 0;
  color: #dc2626;
  font-size: 0.86rem;
  font-weight: 600;
}
.btn-entrar {
  background: #0f766e;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px 16px;
  font-weight: 600;
  cursor: pointer;
}
.btn-entrar:hover {
  background: #115e59;
}
</style>
