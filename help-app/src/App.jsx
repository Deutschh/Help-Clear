import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sofa,
  Sparkles,
  SprayCan,
  Star,
  Truck,
  Waves,
} from "lucide-react";

import Logo from "./assets/help-clear-logo.png";

export default function HelpClearPreview() {
  const phone = "5519994117752";

  const whatsappMessage =
    "Olá! Vim pelo anúncio e gostaria de solicitar um orçamento para higienização de estofados.";

  const whatsappLink = `https://wa.me/${phone}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const services = [
    {
      icon: Sofa,
      title: "Limpeza de Sofás",
      description:
        "Higienização profunda para remover sujeiras, manchas leves, odores e deixar o estofado mais agradável.",
    },
    {
      icon: Waves,
      title: "Higienização de Estofados",
      description:
        "Ideal para cadeiras, poltronas, colchões, bancos e estofados que acumulam poeira no dia a dia.",
    },
    {
      icon: SprayCan,
      title: "Limpeza a Seco",
      description:
        "Processo prático e eficiente, pensado para reduzir umidade e devolver conforto com mais rapidez.",
    },
    {
      icon: Truck,
      title: "Atendimento em Indaiatuba",
      description:
        "Atendimento local com agendamento rápido para residências e empresas na região.",
    },
  ];

  const benefits = [
    "Atendimento em Indaiatuba - SP",
    "Empresa bem avaliada no Google",
    "Orçamento direto pelo WhatsApp",
    "Limpeza para sofás, cadeiras, colchões e estofados",
  ];

  const steps = [
    {
      number: "01",
      title: "Você chama no WhatsApp",
      description:
        "Envie fotos do estofado e informe o bairro para receber uma estimativa inicial.",
    },
    {
      number: "02",
      title: "Recebe o orçamento",
      description:
        "A equipe entende o tipo de limpeza necessária e passa o valor com clareza.",
    },
    {
      number: "03",
      title: "Agenda o melhor horário",
      description:
        "O atendimento é combinado de acordo com sua disponibilidade.",
    },
  ];

  const images = {
    sofa:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    clean:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80",
    room:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80",
    detail:
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=900&q=80",
  };

  return (
    <main className="min-h-screen bg-[#F4FAFF] text-[#08213F]">
      {/* Floating WhatsApp */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#08B85D] text-white shadow-[0_18px_45px_rgba(8,184,93,0.35)] transition hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </a>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <div className="absolute inset-0">
          <div className="absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-[#1D8BFF]/15 blur-[110px]" />
          <div className="absolute bottom-[-160px] right-[-100px] h-[520px] w-[520px] rounded-full bg-[#003D7C]/15 blur-[130px]" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(8,33,63,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(8,33,63,0.035)_1px,transparent_1px)] bg-[size:78px_78px] opacity-35 [mask-image:radial-gradient(circle_at_center,black,transparent_72%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-5 md:px-8 lg:px-10">
          {/* Header */}
          <header className="flex items-center justify-between rounded-full border border-[#08213F]/10 bg-white/80 px-4 py-3 shadow-[0_16px_50px_rgba(8,33,63,0.08)] backdrop-blur-xl">
            <a href="#" className="flex items-center gap-3">
              <img
                src={Logo}
                alt="Help Clear Higienização a Seco"
                className="h-12 w-auto object-contain"
              />

              <div className="hidden sm:block">
                <p className="text-sm font-bold leading-none text-[#08213F]">
                  Help Clear
                </p>
                <p className="mt-1 text-xs text-[#08213F]/45">
                  Higienização a Seco
                </p>
              </div>
            </a>

            <nav className="hidden items-center gap-7 text-sm font-medium text-[#08213F]/55 md:flex">
              <a href="#servicos" className="transition hover:text-[#08213F]">
                Serviços
              </a>
              <a href="#avaliacoes" className="transition hover:text-[#08213F]">
                Avaliações
              </a>
              <a href="#orcamento" className="transition hover:text-[#08213F]">
                Orçamento
              </a>
            </nav>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0057C8] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_35px_rgba(0,87,200,0.24)] transition hover:bg-[#003D7C]"
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Orçamento</span>
            </a>
          </header>

          <div className="grid items-center gap-12 py-14 lg:grid-cols-[0.95fr_1.05fr] lg:py-20">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="max-w-2xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#0057C8]/15 bg-[#EAF4FF] px-4 py-2 text-sm font-semibold text-[#0057C8]">
                <Star className="h-4 w-4 fill-[#FFC542] text-[#FFC542]" />
                5,0 no Google • 137 avaliações
              </div>

              <h1 className="text-[44px] font-black leading-[0.96] tracking-[-0.055em] text-[#08213F] md:text-[68px] lg:text-[82px]">
                Limpeza de sofá e estofados em Indaiatuba.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#08213F]/62 md:text-lg">
                Higienização a seco para sofás, cadeiras, colchões e estofados.
                Solicite um orçamento rápido pelo WhatsApp e deixe seu ambiente
                mais limpo, confortável e agradável.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#0057C8] px-7 py-4 text-sm font-bold text-white shadow-[0_18px_45px_rgba(0,87,200,0.28)] transition hover:bg-[#003D7C]"
                >
                  Solicitar orçamento agora
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </a>

                <a
                  href="tel:+5519994117752"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-[#08213F]/10 bg-white px-7 py-4 text-sm font-bold text-[#08213F]/70 shadow-sm transition hover:border-[#0057C8]/25 hover:text-[#0057C8]"
                >
                  <Phone className="h-4 w-4" />
                  (19) 99411-7752
                </a>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 rounded-2xl border border-[#08213F]/8 bg-white p-4 text-sm text-[#08213F]/60 shadow-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0057C8]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.12 }}
              className="relative"
            >
              <div className="absolute inset-0 rounded-[46px] bg-[#0057C8]/20 blur-[90px]" />

              <div className="relative overflow-hidden rounded-[38px] border border-[#08213F]/10 bg-white p-3 shadow-[0_45px_120px_rgba(8,33,63,0.18)]">
                <div className="relative h-[560px] overflow-hidden rounded-[30px] bg-[#08213F]">
                  <img
                    src={images.sofa}
                    alt="Sofá limpo e higienizado"
                    className="h-full w-full object-cover opacity-85"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#08213F]/95 via-[#08213F]/30 to-transparent" />

                  <div className="absolute left-5 top-5 rounded-2xl border border-white/15 bg-white/12 px-4 py-3 text-white backdrop-blur-xl">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#7EC8FF]" />
                      <span className="text-sm font-bold">Aberto até 19:00</span>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <div className="mb-4 inline-flex rounded-full bg-[#7EC8FF] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#08213F]">
                      Higienização a seco
                    </div>

                    <h2 className="max-w-lg text-4xl font-black leading-[0.96] tracking-[-0.045em] text-white md:text-5xl">
                      Seu sofá limpo, cheiroso e pronto para receber a família.
                    </h2>

                    <p className="mt-4 max-w-md text-sm leading-relaxed text-white/65">
                      Atendimento rápido em Indaiatuba com orçamento pelo
                      WhatsApp.
                    </p>

                    <div className="mt-6 grid grid-cols-3 gap-3">
                      {["Sofás", "Cadeiras", "Colchões"].map((item) => (
                        <div
                          key={item}
                          className="rounded-2xl border border-white/15 bg-white/10 p-3 text-center text-xs font-semibold text-white/80 backdrop-blur-xl"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Budget bar */}
      <section id="orcamento" className="bg-[#0057C8] px-5 py-5 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-3 text-center md:text-left">
            <Sparkles className="h-5 w-5 text-[#7EC8FF]" />
            <p className="font-semibold">
              Quer saber o valor? Envie uma foto do estofado e receba uma
              estimativa pelo WhatsApp.
            </p>
          </div>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-black text-[#0057C8] transition hover:bg-[#EAF4FF]"
          >
            Pedir orçamento
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Services */}
      <section id="servicos" className="px-5 py-20 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-bold text-[#0057C8]">
                Serviços
              </span>

              <h2 className="mt-6 max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.045em] text-[#08213F] md:text-6xl">
                Higienização para quem quer resolver rápido.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#08213F]/55 md:text-base">
              Uma landing page de anúncio precisa ser objetiva: mostrar o
              serviço, gerar confiança e levar o cliente para o orçamento.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className="group rounded-[30px] border border-[#08213F]/8 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(8,33,63,0.12)]"
                >
                  <div className="mb-8 flex h-13 w-13 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#0057C8] transition group-hover:bg-[#0057C8] group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-black tracking-[-0.03em] text-[#08213F]">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#08213F]/55">
                    {service.description}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Before After */}
      <section className="bg-white px-5 py-20 md:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-bold text-[#0057C8]">
              Resultado visual
            </span>

            <h2 className="mt-6 text-4xl font-black leading-[0.98] tracking-[-0.045em] text-[#08213F] md:text-6xl">
              O cliente precisa ver que o serviço transforma.
            </h2>

            <p className="mt-5 max-w-lg text-[#08213F]/58">
              Para anúncios, fotos de antes e depois ajudam muito. Mesmo no
              preview, a estrutura já deixa espaço para mostrar resultados reais
              da Help Clear.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Mostra limpeza profunda de forma visual",
                "Ajuda a justificar o valor do serviço",
                "Gera confiança antes do contato",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <BadgeCheck className="h-5 w-5 text-[#0057C8]" />
                  <span className="text-sm font-semibold text-[#08213F]/70">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-[34px] border border-[#08213F]/8 bg-[#F4FAFF] p-3 shadow-sm">
              <div className="relative h-[380px] overflow-hidden rounded-[26px]">
                <img
                  src={images.detail}
                  alt="Estofado antes da limpeza"
                  className="h-full w-full object-cover saturate-75"
                />
                <div className="absolute left-4 top-4 rounded-full bg-[#08213F] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white">
                  Antes
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-[34px] border border-[#08213F]/8 bg-[#F4FAFF] p-3 shadow-sm">
              <div className="relative h-[380px] overflow-hidden rounded-[26px]">
                <img
                  src={images.clean}
                  alt="Estofado depois da limpeza"
                  className="h-full w-full object-cover"
                />
                <div className="absolute left-4 top-4 rounded-full bg-[#0057C8] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-white">
                  Depois
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section id="avaliacoes" className="px-5 py-20 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="rounded-[38px] bg-[#08213F] p-8 text-white md:p-10">
              <ShieldCheck className="h-10 w-10 text-[#7EC8FF]" />

              <h2 className="mt-10 max-w-xl text-4xl font-black leading-[0.98] tracking-[-0.045em] md:text-6xl">
                Bem avaliada por quem já contratou.
              </h2>

              <p className="mt-6 max-w-md text-white/58">
                A Help Clear aparece no Google com nota 5,0 e mais de 130
                avaliações, um ponto forte para transformar cliques em pedidos
                de orçamento.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-[34px] border border-[#08213F]/8 bg-white p-7 shadow-sm">
                <div className="flex items-center gap-1 text-[#FFC542]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} className="h-5 w-5 fill-current" />
                  ))}
                </div>

                <p className="mt-8 text-5xl font-black text-[#08213F]">5,0</p>
                <p className="mt-2 text-sm font-semibold text-[#08213F]/55">
                  avaliação média no Google
                </p>
              </div>

              <div className="rounded-[34px] border border-[#08213F]/8 bg-white p-7 shadow-sm">
                <p className="text-5xl font-black text-[#08213F]">137+</p>
                <p className="mt-2 text-sm font-semibold text-[#08213F]/55">
                  avaliações de clientes
                </p>

                <p className="mt-8 text-sm leading-relaxed text-[#08213F]/50">
                  “Trabalho maravilhoso, super organizados, honestos e
                  educados.”
                </p>
              </div>

              <div className="rounded-[34px] border border-[#08213F]/8 bg-white p-7 shadow-sm md:col-span-2">
                <MapPin className="h-7 w-7 text-[#0057C8]" />

                <h3 className="mt-8 text-2xl font-black tracking-[-0.03em]">
                  Atendimento local em Indaiatuba
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#08213F]/55">
                  R. Israel Batista da Silva - Jardim Barcelona, Indaiatuba - SP.
                  Ideal para campanhas focadas em clientes próximos que buscam
                  higienização de estofados na região.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="bg-white px-5 py-20 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <span className="inline-flex rounded-full bg-[#EAF4FF] px-4 py-2 text-sm font-bold text-[#0057C8]">
              Como funciona
            </span>

            <h2 className="mt-6 text-4xl font-black leading-[0.98] tracking-[-0.045em] text-[#08213F] md:text-6xl">
              Orçamento simples, rápido e direto.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-[34px] border border-[#08213F]/8 bg-[#F4FAFF] p-7"
              >
                <span className="text-5xl font-black text-[#0057C8]/25">
                  {step.number}
                </span>

                <h3 className="mt-8 text-2xl font-black tracking-[-0.03em] text-[#08213F]">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#08213F]/55">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 py-20 md:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[42px] bg-[#0057C8] text-white shadow-[0_40px_120px_rgba(0,87,200,0.22)]">
          <div className="relative px-7 py-12 md:px-12 md:py-16">
            <div className="absolute right-[-120px] top-[-120px] h-80 w-80 rounded-full bg-white/20 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold text-white/70">
                  Peça seu orçamento
                </span>

                <h2 className="mt-5 max-w-3xl text-4xl font-black leading-[0.98] tracking-[-0.045em] md:text-6xl">
                  Seu sofá precisa de uma higienização?
                </h2>

                <p className="mt-5 max-w-xl text-white/65">
                  Clique no botão, envie uma foto do estofado e receba uma
                  estimativa para limpeza em Indaiatuba.
                </p>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-black text-[#0057C8] transition hover:bg-[#EAF4FF]"
              >
                <MessageCircle className="h-4 w-4" />
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}