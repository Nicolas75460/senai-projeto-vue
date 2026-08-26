import { reactive, ref } from 'vue'
import { submitContactForm } from '../services/contactService'
import type { ContactForm, FormErrors } from '../types'

export function useContactForm() {
  const form = reactive<ContactForm>({ name: '', email: '', company: '', message: '' })
  const errors = reactive<FormErrors>({})
  const isLoading = ref(false)
  const status = ref<'idle' | 'success' | 'error'>('idle')
  const statusMessage = ref('')

  function validate() {
    Object.keys(errors).forEach((key) => delete errors[key as keyof FormErrors])
    if (!form.name.trim()) errors.name = 'Digite seu nome.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Digite um e-mail válido.'
    if (!form.company.trim()) errors.company = 'Informe sua empresa.'
    if (form.message.trim().length < 10) errors.message = 'Conte um pouco mais sobre seu desafio.'
    return Object.keys(errors).length === 0
  }

  async function submit() {
    status.value = 'idle'
    if (!validate()) return
    isLoading.value = true
    try {
      await submitContactForm(form)
      status.value = 'success'
      statusMessage.value = 'Recebemos sua mensagem. Em breve, alguém do time Norte fala com você.'
      Object.assign(form, { name: '', email: '', company: '', message: '' })
    } catch (error) {
      status.value = 'error'
      statusMessage.value = error instanceof Error ? error.message : 'Algo deu errado. Tente novamente.'
    } finally {
      isLoading.value = false
    }
  }

  return { form, errors, isLoading, status, statusMessage, submit }
}
