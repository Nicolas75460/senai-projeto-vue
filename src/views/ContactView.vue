<script setup lang="ts">
import SiteFooter from '../components/SiteFooter.vue'
import { useContactForm } from '../composables/useContactForm'

const { form, errors, isLoading, status, statusMessage, submit } = useContactForm()
</script>

<template>
  <div class="page contact-page"><section class="contact-layout section-shell"><div class="contact-intro"><p class="eyebrow"><span class="eyebrow-line"></span> Vamos conversar</p><h1>Uma boa conversa pode mudar <em>o próximo capítulo.</em></h1><p>Conte onde sua equipe está e a gente mostra como a Norte pode ajudar a abrir caminho.</p><div class="contact-details"><span>hello@norte.studio</span><span>São Paulo · Brasil</span></div></div><form class="contact-form" novalidate @submit.prevent="submit"><div class="form-heading"><span>01</span><p>Fale um pouco sobre você</p></div><label>Seu nome<input v-model="form.name" type="text" autocomplete="name" placeholder="Como podemos chamar você?"><small v-if="errors.name" class="field-error">{{ errors.name }}</small></label><label>E-mail profissional<input v-model="form.email" type="email" autocomplete="email" placeholder="voce@empresa.com"><small v-if="errors.email" class="field-error">{{ errors.email }}</small></label><label>Empresa<input v-model="form.company" type="text" autocomplete="organization" placeholder="Onde você trabalha?"><small v-if="errors.company" class="field-error">{{ errors.company }}</small></label><label>O que você quer transformar?<textarea v-model="form.message" rows="4" placeholder="Qual desafio está no seu caminho?"></textarea><small v-if="errors.message" class="field-error">{{ errors.message }}</small></label><button class="button button-dark form-submit" type="submit" :disabled="isLoading">{{ isLoading ? 'Enviando...' : 'Enviar mensagem' }} <span v-if="!isLoading" aria-hidden="true">↗</span></button><p v-if="status !== 'idle'" class="form-status" :class="status">{{ statusMessage }}</p></form></section><SiteFooter /></div>
</template>
