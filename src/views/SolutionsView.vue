<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'

const solutions = [
  { tag: '01 / Direção', title: 'Estratégia que vira rotina', text: 'Transforme objetivos abstratos em prioridades visíveis, com contexto para cada pessoa decidir melhor.', points: ['Metas e prioridades conectadas', 'Rituais de alinhamento', 'Visão executiva em tempo real'] },
  { tag: '02 / Ritmo', title: 'Execução sem atrito', text: 'Dê ao time um fluxo de trabalho que respeita o foco e torna cada avanço perceptível.', points: ['Fluxos adaptáveis', 'Colaboração assíncrona', 'Automação de tarefas'] },
  { tag: '03 / Aprendizado', title: 'Dados que orientam', text: 'Leia os sinais do seu processo e descubra onde colocar energia para acelerar o resultado.', points: ['Indicadores essenciais', 'Relatórios inteligentes', 'Histórico de decisões'] },
]
</script>

<template>
  <div class="page"><section class="page-hero section-shell"><p class="eyebrow"><span class="eyebrow-line"></span> Soluções Norte</p><h1>O trabalho flui quando<br><em>tudo aponta para o mesmo lugar.</em></h1><p>Uma plataforma, três movimentos: dar direção, criar ritmo e aprender com o caminho.</p></section>
  <section class="solutions-list section-shell"><article v-for="solution in solutions" :key="solution.tag" class="solution-row"><div><p class="solution-tag">{{ solution.tag }}</p><h2>{{ solution.title }}</h2></div><div class="solution-detail"><p>{{ solution.text }}</p><ul><li v-for="point in solution.points" :key="point">{{ point }} <span aria-hidden="true">↗</span></li></ul></div></article></section>
  <section class="simple-cta section-shell"><h2>Vamos encontrar<br><em>seu norte?</em></h2><RouterLink class="button button-dark" to="/contato">Conhecer a plataforma <span aria-hidden="true">↗</span></RouterLink></section><SiteFooter /></div>
</template>
