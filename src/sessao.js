import { reactive } from 'vue'

export const sessao = reactive({
  usuario: '',
  inscricoes: [],
  entrar(nome) {
    this.usuario = nome.trim()
  },
  sair() {
    this.usuario = ''
    this.inscricoes = []
  },
  inscrever(cursoId) {
    const idNum = Number(cursoId)
    if (!this.inscricoes.includes(idNum)) {
      this.inscricoes.push(idNum)
    }
  }
})
