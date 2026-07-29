import { PageBanner } from "@/components/banner";
import { ContactForm } from "@/components/contact-form";
import { ContactCard } from "@/components/contactCard";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildLocalBusinessJsonLd } from "@/lib/seo/jsonld";
import { COMPANY_ADDRESS } from "@/lib/seo/address";

export const metadata = buildMetadata({
  title: "Fale Conosco",
  description:
    "Entre em contato com a Innovatech Telecom. Tire dúvidas, solicite orçamentos ou conheça nossas soluções de conectividade rural.",
  canonicalPath: "/fale-conosco",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://innovatechtelecom.com";

const localBusinessJsonLd = buildLocalBusinessJsonLd({
  name: "Innovatech Telecom",
  url: siteUrl,
  telephone: "+55 19 3251-0487",
  address: COMPANY_ADDRESS,
});

export default function FaleConoscoPage() {
  return (
    <div>
      {localBusinessJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      )}
      <PageBanner
        titulo="Fale Conosco"
        texto="Nossa equipe está pronta para responder suas dúvidas e apresentar soluções."
      />

      <section className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-12 px-8 py-20 lg:grid-cols-2 lg:items-start lg:gap-16 lg:px-8 lg:py-24">
        <div className="flex w-full flex-col gap-[25px]">
          <span className=" text-sm lg:text-xl">Contato Direto</span>

          <div className="flex w-full flex-col gap-6">
            <ContactCard
              icone="/icon-telefone.png"
              titulo="Telefone"
              informacao="+55 19 3251-0487"
              href="tel:+551932510487"
            />

            <ContactCard
              icone="/icon-email.png"
              titulo="Email"
              informacao="innovatech@innovatechtelecom.com"
              href="mailto:innovatech@innovatechtelecom.com"
            />
          </div>
        </div>

        <ContactForm />
      </section>
    </div>
  );
}
