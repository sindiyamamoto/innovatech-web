interface PageBannerProps {
  titulo: string;
  texto?: string;
  corFundo?: string;
  corTexto?: string;
}

const ellipses = [
  "-top-32 left-[58%] h-[470px] w-[470px] lg:-top-32 lg:left-[9%] lg:h-[380px] lg:w-[380px]",

  "-bottom-[420px] -left-[190px] h-[610px] w-[760px] lg:-bottom-[210px] lg:-left-[70px] lg:h-[570px] lg:w-[570px]",

  "-bottom-[390px] -right-[330px] h-[620px] w-[620px] lg:-bottom-[210px] lg:right-[6%] lg:h-[570px] lg:w-[570px]",

  "top-[165px] -right-[165px] h-[330px] w-[330px] lg:-top-24 lg:-right-20 lg:h-[370px] lg:w-[370px]",
];

export function PageBanner({
  titulo,
  texto,
  corFundo = "bg-primary",
  corTexto = "text-white",
}: PageBannerProps) {
  return (
    <section
      className={`relative z-[-1] h-[500px] w-full overflow-hidden ${corFundo}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
      >
        {ellipses.map((ellipse) => (
          <span
            key={ellipse}
            className={`absolute rounded-full bg-linear-to-b from-[#FD6E4F] to-primary ${ellipse}`}
          />
        ))}
      </div>

      <div
        className={`relative z-10 mx-auto flex h-full w-full max-w-[1440px] items-center px-5 md:px-10 lg:px-20 ${corTexto}`}
      >
        <div>
          <h1 className="text-[40px] font-semibold leading-tight lg:text-[64px]">
            {titulo}
          </h1>

          {texto && (
            <p className="mt-4 max-w-[650px] text-[18px] leading-snug lg:text-[20px]">
              {texto}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}