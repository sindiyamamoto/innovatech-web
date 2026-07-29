'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'react-toastify'
import { z } from 'zod'
import { Button } from './button'
import { FormField } from './form-field'
import { FormInput } from './form-input'
import { FormTextarea } from './form-textarea'


export const contactSchema = z.object({
  nome: z
    .string()
    .min(2, 'O nome deve ter pelo menos 2 caracteres.')
    .max(100, 'O nome deve ter no máximo 100 caracteres.'),
  email: z
    .email('Informe um e-mail válido.')
    .min(1, 'O e-mail é obrigatório.'),
  assunto: z
    .string()
    .min(3, 'O assunto deve ter pelo menos 3 caracteres.')
    .max(150, 'O assunto deve ter no máximo 150 caracteres.'),
  mensagem: z
    .string()
    .min(10, 'A mensagem deve ter pelo menos 10 caracteres.')
    .max(2000, 'A mensagem deve ter no máximo 2000 caracteres.'),
})

type ContactFormData = z.infer<typeof contactSchema>

export function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  async function onSubmit(data: ContactFormData) {
    try {
      console.log("data: ", data)

      const res = await fetch("/api/contato", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        throw new Error("Falha no envio");
      }

      toast.success("Mensagem enviada com sucesso! Entraremos em contato em breve.");
      reset();
    } catch {
      toast.error("Erro ao enviar a mensagem. Tente novamente mais tarde.");
    }
  }

  return (
    <div className="w-full bg-primary/90 p-5 rounded-2xl">
      <h3 className="mb-6 text-3xl font-bold text-primary-foreground">
        Entre em contato conosco
      </h3>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField label="Seu Nome" error={errors.nome?.message}>
            <FormInput
              id="nome"
              placeholder="Digite seu nome"
              hasError={!!errors.nome}
              {...register('nome')}
            />
          </FormField>

          <FormField label="Seu E-mail" error={errors.email?.message}>
            <FormInput
              id="email"
              type="email"
              placeholder="Digite seu e-mail"
              hasError={!!errors.email}
              {...register('email')}
            />
          </FormField>
        </div>

        <FormField label="Assunto" error={errors.assunto?.message}>
          <FormInput
            id="assunto"
            placeholder="Digite o assunto"
            hasError={!!errors.assunto}
            {...register('assunto')}
          />
        </FormField>

        <FormField label="Mensagem" error={errors.mensagem?.message}>
          <FormTextarea
            id="mensagem"
            placeholder="Digite sua mensagem"
            rows={6}
            hasError={!!errors.mensagem}
            {...register('mensagem')}
          />
        </FormField>

        <div className="flex justify-end">
          <Button
            type="submit"
            variant="secondary"
            icon
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Enviando...' : 'Enviar mensagem'}
          </Button>
        </div>
      </form>
    </div>
  )
}
