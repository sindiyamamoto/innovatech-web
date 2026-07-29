// Client Component: uses framer-motion for scroll-triggered animations and staggered entrance effects
"use client";

import { ProductCard } from "@/components/product/product-card";
import { products } from "@/data/products";
import { motion, Variants } from "framer-motion";
import Image from "next/image";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

export function HomeClient() {
  return (
    <div>
      <Image
        src="/homepage_banner.png"
        alt="Ilustração da solução AgroNet 4G/5G para conectividade no campo, conectando máquinas, sensores IoT, drones, silos, rebanhos e propriedades rurais"
        width={1402}
        height={1122}
        className="w-full aspect-video object-cover"
        priority
      />

      <div className="mx-auto max-w-7xl space-y-48 py-24 px-8">
        <section className="space-y-10">
          <motion.div
            className="w-full max-w-197.5 space-y-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
          >
            <motion.h3 variants={fadeUp} className="text-base lg:text-xl">
              Nossos Produtos
            </motion.h3>
            <motion.h2
              variants={fadeUp}
              className="text-3xl lg:text-5xl font-semibold"
            >
              Conectividade Privada e Inteligência para o Agronegócio
            </motion.h2>
            <motion.span
              variants={fadeUp}
              className="inline-block text-base lg:text-xl"
            >
              Soluções autônomas de rede 4G e 5G de longo alcance para
              monitoramento, voz, vídeo e IoT no campo — desenvolvidas com
              tecnologia própria.
            </motion.span>
          </motion.div>

          <motion.div
            className="w-full grid grid-cols-1 gap-3 lg:gap-0 lg:grid-cols-3 h-fit lg:h-180"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="lg:col-span-2">
              <ProductCard
                product={products[0]}
                variant="primary"
                className="h-full"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <ProductCard
                product={products[1]}
                variant="outline"
                className="h-full"
              />
            </motion.div>
            <motion.div variants={fadeUp}>
              <ProductCard
                product={products[2]}
                variant="outline"
                className="h-full"
              />
            </motion.div>
            <motion.div variants={fadeUp} className="lg:col-span-2">
              <ProductCard
                product={products[3]}
                variant="outline"
                className="h-full"
              />
            </motion.div>
          </motion.div>
        </section>

        <motion.section
          className="w-full flex flex-col lg:flex-row items-center justify-between gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="w-full max-w-197.5 space-y-2"
          >
            <h3 className="text-base lg:text-xl">Quem Somos</h3>
            <h2 className="text-3xl lg:text-5xl font-semibold">
              Empresa brasileria de telecomunicações
            </h2>
            <Image
              src="/homepage_about_us.png"
              alt="Ilustração de torre conectando o globo terrestre"
              width={487}
              height={365}
              className="w-full block lg:hidden mx-auto"
            />
            <span className="inline-block text-base lg:text-xl">
              A Innovatech Telecom é uma empresa focada na inovação tecnológica
              em telecomunicações especializada em processamento digital de
              sinais, camadas física e de protocolos de sistemas celulares
              4G-LTE/LTE-M/NB-IoT e 5G-NR. Assim, desenvolve projetos inovadores
              de sistemas de comunicação sem fio ("wireless"), incluindo-se IoT,
              que utilizam protocolos de sistemas celulares e hardwares baseados
              em SDR ("Software Defined Radio").
            </span>
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, x: 40 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.6, ease: "easeOut" },
              },
            }}
            className="w-full hidden lg:block"
          >
            <Image
              src="/homepage_about_us.png"
              alt="Ilustração de torre conectando o globo terrestre"
              width={487}
              height={365}
              className="w-full"
            />
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
