<template>
  <footer class="site-footer">
    <div class="footer-grid">
      <div><span class="footer-kicker">Norte</span><p>Clareza para o trabalho que move seu negócio.</p></div>
      <div class="footer-links"><RouterLink to="/solucoes">Soluções</RouterLink><RouterLink to="/contato">Contato</RouterLink><a href="mailto:ola@norte.studio">ola@norte.studio</a></div>
      <small>© 2026 Norte Studio</small>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>
