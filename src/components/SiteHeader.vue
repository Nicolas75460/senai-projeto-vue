<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import LogoMark from './LogoMark.vue'

const route = useRoute()
const menuOpen = ref(false)

function closeMenu() {
  menuOpen.value = false
}
</script>

<template>
  <header class="site-header">
    <div class="nav-shell">
      <LogoMark />
      <button class="menu-toggle" type="button" :aria-expanded="menuOpen" :aria-label="menuOpen ? 'Fechar menu' : 'Abrir menu'" @click="menuOpen = !menuOpen">
        <span></span><span></span>
      </button>
      <nav class="main-nav" :class="{ 'is-open': menuOpen }" aria-label="Navegação principal">
        <RouterLink to="/" :class="{ active: route.name === 'home' }" @click="closeMenu">Visão geral</RouterLink>
        <RouterLink to="/solucoes" :class="{ active: route.name === 'solutions' }" @click="closeMenu">Soluções</RouterLink>
        <RouterLink to="/contato" :class="{ active: route.name === 'contact' }" @click="closeMenu">Contato</RouterLink>
        <RouterLink class="nav-cta" to="/contato" @click="closeMenu">Falar com o time <span aria-hidden="true">↗</span></RouterLink>
      </nav>
    </div>
  </header>
</template>
