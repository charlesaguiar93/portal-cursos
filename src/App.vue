<script setup>
import { useRouter } from 'vue-router'
import { sessao } from './sessao.js'

const router = useRouter()

function sair() {
  sessao.sair()
  router.push('/')
}
</script>

<template>
  <div class="app">
    <header class="navbar">
      <div class="nav-conteudo">
        <div class="nav-esquerda">
          <span class="marca">🎓 Portal de Cursos</span>
          <nav class="menu">
            <RouterLink to="/">Início</RouterLink>
            <RouterLink to="/cursos">Cursos</RouterLink>
            <RouterLink to="/minha-area">Minha área</RouterLink>
          </nav>
        </div>

        <div class="nav-direita">
          <template v-if="sessao.usuario">
            <span>Olá, {{ sessao.usuario }}!</span>
            <button type="button" class="btn-sair" @click="sair">Sair</button>
          </template>
          <RouterLink v-else to="/login" class="link-entrar">Entrar</RouterLink>
        </div>
      </div>
    </header>

    <main class="container">
      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;
  background: #f8fafc;
  color: #1e293b;
}
</style>

<style scoped>
.navbar {
  background: #0f766e;
  color: #ffffff;
  padding: 14px 24px;
}
.nav-conteudo {
  max-width: 1120px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}
.nav-esquerda {
  display: flex;
  align-items: center;
  gap: 24px;
}
.marca {
  font-weight: 700;
  font-size: 1.05rem;
}
.menu {
  display: flex;
  gap: 18px;
}
.menu a {
  color: #ccfbf1;
  text-decoration: none;
  padding-bottom: 3px;
  border-bottom: 2px solid transparent;
}
.menu a.router-link-active {
  color: #ffffff;
  font-weight: 700;
  border-bottom-color: #ffffff;
}
.nav-direita {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
}
.btn-sair {
  background: transparent;
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 6px;
  padding: 4px 10px;
  cursor: pointer;
}
.btn-sair:hover {
  background: rgba(255, 255, 255, 0.15);
}
.link-entrar {
  color: #ffffff;
  text-decoration: none;
  border: 1px solid rgba(255, 255, 255, 0.7);
  border-radius: 6px;
  padding: 4px 12px;
}
.container {
  max-width: 1120px;
  margin: 36px auto;
  padding: 0 24px;
}
</style>
