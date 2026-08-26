export interface ContactForm {
  name: string
  email: string
  company: string
  message: string
}

export interface FormErrors {
  name?: string
  email?: string
  company?: string
  message?: string
}
