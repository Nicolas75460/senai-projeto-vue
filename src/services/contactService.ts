import type { ContactForm } from '../types'

export async function submitContactForm(form: ContactForm): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (form.email.toLowerCase().includes('erro')) {
    throw new Error('Não foi possível enviar agora. Tente novamente em instantes.')
  }
}
