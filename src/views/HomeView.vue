<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SiteFooter from '../components/SiteFooter.vue'

const benefits = [
  { number: '01', title: 'Enxergue o todo', text: 'Uma visão única do que importa, sem ruído e sem planilhas perdidas.' },
  { number: '02', title: 'Mova o trabalho', text: 'Ritmos claros e decisões rápidas para sua equipe sair do lugar.' },
  { number: '03', title: 'Meça o avanço', text: 'Dados que contam a história do negócio, não apenas mais um dashboard.' },
]

const logos = ['Mira', 'Vértice', 'Ateliê 27', 'Orbe']
</script>

<template>
  <div class="page home-page">
    <section class="hero section-shell">
      <div class="hero-copy reveal-up">
        <p class="eyebrow"><span class="eyebrow-line"></span> Plataforma de clareza operacional</p>
        <h1>Trabalho com <em>direção.</em></h1>
        <p class="hero-lead">Norte conecta estratégia, pessoas e execução em um só lugar. Para equipes que querem fazer melhor, com menos dispersão.</p>
        <div class="hero-actions">
          <RouterLink class="button button-dark" to="/contato">Começar uma conversa <span aria-hidden="true">↗</span></RouterLink>
          <RouterLink class="text-link" to="/solucoes">Explorar soluções <span aria-hidden="true">→</span></RouterLink>
        </div>
        <div class="hero-note"><span class="status-dot"></span> Feito para times que não param de evoluir</div>
      </div>
      <div class="hero-visual reveal-up delay-one" aria-label="Interface de acompanhamento de projetos Norte">
        <div class="visual-orbit orbit-one"></div><div class="visual-orbit orbit-two"></div>
        <div class="visual-panel">
          <div class="panel-top"><span class="panel-label">Resumo semanal</span><span class="panel-menu">•••</span></div>
          <div class="metric-row"><strong>84<span>%</span></strong><span class="positive">+12,4%</span></div>
          <p class="panel-caption">progresso do trimestre</p>
          <div class="chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><b></b></div>
          <div class="panel-bottom"><span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span></div>
        </div>
        <div class="floating-card"><span class="mini-icon">✦</span><div><b>Foco da semana</b><small>Produto & estratégia</small></div><span class="arrow">→</span></div>
      </div>
    </section>

    <section class="trust-bar section-shell"><p>Times que escolheram avançar</p><div class="logo-list"><span v-for="logo in logos" :key="logo">{{ logo }}</span></div></section>
    <section class="signal-strip section-shell" aria-label="Indicadores da Norte">
      <div class="signal-item"><strong>3x</strong><span>mais clareza nas prioridades</span></div>
      <div class="signal-item"><strong>+28%</strong><span>de ritmo nas entregas</span></div>
      <div class="signal-item"><strong>1 só</strong><span>lugar para decidir e agir</span></div>
    </section>

    <section class="intro-section section-shell">
      <div class="section-heading"><p class="eyebrow"><span class="eyebrow-line"></span> O que muda</p><h2>Menos esforço para<br><em>chegar mais longe.</em></h2></div>
      <p class="section-description">A Norte tira a complexidade do caminho. Você entende o momento, alinha o time e faz a próxima coisa certa.</p>
    </section>
    <section class="benefits-grid section-shell" aria-label="Benefícios da plataforma">
      <article v-for="benefit in benefits" :key="benefit.number" class="benefit-item"><span class="benefit-number">{{ benefit.number }}</span><h3>{{ benefit.title }}</h3><p>{{ benefit.text }}</p><span class="benefit-arrow" aria-hidden="true">↗</span></article>
    </section>
    <section class="cta-band section-shell"><div><p class="eyebrow eyebrow-light"><span class="eyebrow-line"></span> Próximo passo</p><h2>Seu melhor trabalho<br><em>começa aqui.</em></h2></div><RouterLink class="button button-light" to="/contato">Falar com a Norte <span aria-hidden="true">↗</span></RouterLink></section>
    <SiteFooter />
  </div>
</template>
