import emailjs from "@emailjs/nodejs";

emailjs.init({
  publicKey: process.env.EMAILJS_PUBLIC_KEY!,
  privateKey: process.env.EMAILJS_PRIVATE_KEY!,
});

export interface ContactEmailParams {
  nome: string;
  email: string;
  assunto: string;
  mensagem: string;
  pageOrigin: string;
}

export async function sendContactEmail({
  nome,
  email,
  assunto,
  mensagem,
  pageOrigin,
}: ContactEmailParams): Promise<void> {
  const sentAt = new Date().toLocaleString("pt-BR", {
    timeZone: "America/Sao_Paulo",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  await emailjs.send(
    process.env.EMAILJS_SERVICE_ID!,
    process.env.EMAILJS_TEMPLATE_ID!,
    {
      from_name: nome,
      reply_to: email,
      subject: assunto,
      message: mensagem,
      sent_at: sentAt,
      page_origin: pageOrigin,
      logo_url: `${process.env.NEXT_PUBLIC_APP_URL}/innovatech_logo.png`,
    }
  );
}
