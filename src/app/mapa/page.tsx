import { PageBanner } from "@/components/banner";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Nossa Localização",
  description:
    "Encontre a Innovatech Telecom em Campinas/SP. Estamos na Rua Paula Bueno, 1140, Sala 21, Taquaral — consulte o mapa e venha nos visitar.",
  canonicalPath: "/mapa",
});

export default function Mapa() {
  return (
    <div>
      <PageBanner
        titulo="Nossa Localização"
        texto="A Innovatech Telecom está localizada no Taquaral. Abaixo é mostrado o mapa de acesso ao local."
        corFundo="bg-muted"
        corTexto="text-secondary"
      />

      <section
        aria-label="Localização da Innovatech Telecom"
        className="w-full px-5 py-16 xl:py-[150px]"
      >
        <div className="mx-auto flex w-full max-w-[475px] flex-col xl:max-w-[1153px] xl:flex-row xl:items-center">
          <div className="aspect-square w-full overflow-hidden xl:h-[795px] xl:w-[795px] xl:shrink-0">
            <iframe
              src="https://www.google.com/maps?q=Rua%20Paula%20Bueno%2C%201140%20-%20Taquaral%2C%20Campinas%20-%20SP%2C%2013076-061&z=15&output=embed"
              title="Mapa com a localização da Innovatech Telecom"
              className="h-full w-full border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex w-full flex-col gap-8 rounded-b-2xl border-b-[15px] border-[#190348] bg-[#190348] px-5 py-8 text-center text-secondary-foreground xl:h-[795px] xl:w-[358px] xl:shrink-0 xl:justify-center xl:gap-[50px] xl:rounded-bl-none xl:rounded-r-2xl xl:border-b-0 lg:border-l-[15px] xl:px-[35px] xl:py-0 xl:text-left ">
            <div className="flex flex-col gap-[25px]">
              <h2 className="text-2xl font-bold text-primary">Endereço</h2>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Rua+Paula+Bueno+1140,+Taquaral,+Campinas,+SP,+13076-061"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Abrir o endereço da Innovatech Telecom no Google Maps"
                className="text-lg leading-snug transition-opacity hover:opacity-80 xl:text-2xl"
              >
                Rua Paula Bueno, nº 1.140
                <br />
                Sala 21 — Taquaral
                <br />
                Campinas, SP
                <br />
                CEP 13076-061
              </a>
            </div>

            <div className="flex flex-col gap-[25px]">
              <h2 className="text-2xl font-bold text-primary">Telefone</h2>

              <a
                href="tel:+551932510487"
                className="text-lg leading-snug transition-opacity hover:opacity-80 xl:text-2xl"
              >
                +55 19 3251-0487
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
