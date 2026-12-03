'use client'
import { useState } from "react";
import Cabecalho from "./componentes/Cabecalho";
import Cadastro from "./componentes/Cadastro";

const etapas = [
  {
    numero: "01",
    icone: "🧒",
    titulo: "Escolha quem vai viver a aventura",
    descricao:
      "Dê um nome ao protagonista e escolha os temas que fazem os olhos da criança brilharem.",
    cor: "bg-[#fbe6d8]",
  },
  {
    numero: "02",
    icone: "✨",
    titulo: "A imaginação ganha vida",
    descricao:
      "A inteligência artificial cria uma narrativa original, com linguagem adequada para cada idade.",
    cor: "bg-[#e4edda]",
  },
  {
    numero: "03",
    icone: "📚",
    titulo: "Leia, releia e guarde",
    descricao:
      "Uma nova história para compartilhar hoje e guardar na memória por muito tempo.",
    cor: "bg-[#eee7f5]",
  },
];

export default function Home() {
  const [abaAtiva, setAbativa] = useState<boolean>(false)
  console.log(abaAtiva)
  return (
    <>
      <Cabecalho setAbativa={setAbativa} />
      <main id="inicio">
        {abaAtiva && <Cadastro setAbativa={setAbativa} />}
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-28 lg:pt-20">
          <div className="max-w-2xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dce8d9] bg-white/80 px-4 py-2 text-sm font-semibold text-[#47765f] shadow-sm">
              <span aria-hidden="true">✦</span>
              Histórias mágicas, feitas só para ela
            </p>
            <h1 className="font-serif text-5xl font-semibold leading-[1.08] tracking-tight text-[#233a32] sm:text-6xl lg:text-[4.25rem]">
              Toda criança pode ser{" "}
              <span className="text-[#d47c52]">a estrela</span> da própria
              história.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#64736b]">
              Um nome, um mundo de possibilidades e uma história que não existe
              em nenhum outro lugar. Mais encanto para a hora de ler juntinhos.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#286b53] px-7 py-3.5 font-semibold text-white shadow-lg shadow-[#286b53]/20 transition hover:-translate-y-0.5 hover:bg-[#205640] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#286b53]"
                href="#como-funciona"
              >
                Descubra como funciona
                <span aria-hidden="true">→</span>
              </a>
              <a
                className="inline-flex min-h-14 items-center justify-center rounded-full border border-[#d9ded5] bg-white/70 px-7 py-3.5 font-semibold text-[#344b40] transition hover:border-[#286b53] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#286b53]"
                href="#historia-exemplo"
              >
                Espie uma história
              </a>
            </div>
            <div className="mt-7 flex items-center gap-2 text-sm text-[#66746c]">
              <span className="text-lg" aria-hidden="true">
                🛡️
              </span>
              Um espaço positivo, seguro e feito para cada idade.
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[31rem]">
            <div
              aria-hidden="true"
              className="absolute -left-7 top-12 h-24 w-24 rounded-full bg-[#f7d8bd] blur-2xl sm:-left-12"
            />
            <div
              aria-hidden="true"
              className="absolute -right-4 bottom-10 h-32 w-32 rounded-full bg-[#dce8cb] blur-2xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-[#f2e8d9] p-3 shadow-[0_30px_80px_-35px_rgba(47,64,49,0.38)] sm:rotate-2">
              <div className="relative min-h-[26rem] overflow-hidden rounded-[1.5rem] bg-[#6a7892] sm:min-h-[31rem]">
                <svg
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full"
                  fill="none"
                  preserveAspectRatio="xMidYMid slice"
                  viewBox="0 0 520 600"
                >
                  <rect width="520" height="600" fill="#77849B" />
                  <circle cx="393" cy="111" r="48" fill="#F8DDA7" />
                  <path
                    d="m75 181 7-17 7 17 17 7-17 7-7 17-7-17-17-7 17-7Zm322 63 5-12 5 12 12 5-12 5-5 12-5-12-12-5 12-5Z"
                    fill="#FFF6DB"
                  />
                  <circle cx="142" cy="116" r="4" fill="#FFF6DB" />
                  <circle cx="300" cy="89" r="3" fill="#FFF6DB" />
                  <circle cx="448" cy="204" r="3" fill="#FFF6DB" />
                  <path
                    d="M0 374c79-70 144-83 222-42 68 36 109 26 162-8 43-27 90-36 136-14v290H0V374Z"
                    fill="#9EAE91"
                  />
                  <path
                    d="M0 433c74-48 141-47 210-8 69 39 143 37 203-4 38-26 72-31 107-20v199H0V433Z"
                    fill="#637D68"
                  />
                  <path
                    d="M0 492c81-35 157-26 226 13 62 35 132 34 196-4 37-22 70-23 98-13v112H0V492Z"
                    fill="#405E51"
                  />
                  <path
                    d="M252 391c-19-33-14-73 7-91 22 17 31 54 12 91m-39-21c-27-6-44-31-40-52 25 0 47 21 47 46m33-2c22-19 53-18 68-1-12 21-40 29-62 15"
                    fill="#E4B875"
                  />
                  <path
                    d="M256 391v73m-31-48c11 9 23 14 35 16m12-21c-9 10-17 16-28 19"
                    stroke="#6F4D3D"
                    strokeLinecap="round"
                    strokeWidth="5"
                  />
                  <path
                    d="M245 468c-19-6-37 4-40 19 14 9 34 7 45-5m15-8c19-8 38 1 43 15-13 10-33 10-46 0"
                    fill="#F0C982"
                  />
                  <path
                    d="M101 492c-13-24-9-52 6-66 16 13 22 39 9 65m-26-29c-20-5-33-23-30-39 18 0 35 16 35 34"
                    fill="#E8C28A"
                  />
                  <path
                    d="M107 491v52m-21-35c8 7 16 10 25 12"
                    stroke="#6F4D3D"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                </svg>
                <div className="absolute inset-x-0 top-0 p-7 text-center text-white sm:p-9">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80">
                    Era uma vez
                  </p>
                  <p className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                    A guardiã
                    <br />
                    das estrelas
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white/90 backdrop-blur">
                    Uma aventura só sua
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-lg backdrop-blur sm:bottom-7 sm:left-7">
                  <p className="text-xs font-medium text-[#748078]">
                    Para ler juntinhos
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#344b40]">
                    Feita com carinho ✨
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -right-2 top-7 rotate-6 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-[#8c6339] shadow-lg sm:-right-8">
              📖 Abre e imagina!
            </div>
          </div>
        </section>

        <section
          aria-label="O que torna cada história especial"
          className="border-y border-[#e9e5db] bg-white/60"
          id="para-familia"
        >
          <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-3 sm:px-10 lg:px-12">
            <div className="flex items-center gap-4">
              <span className="text-2xl" aria-hidden="true">
                💛
              </span>
              <p className="text-sm font-medium leading-6 text-[#506057]">
                Protagonistas com o nome e o jeitinho da criança
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl" aria-hidden="true">
                🌱
              </span>
              <p className="text-sm font-medium leading-6 text-[#506057]">
                Aventuras que celebram amizade, coragem e empatia
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-2xl" aria-hidden="true">
                🌙
              </span>
              <p className="text-sm font-medium leading-6 text-[#506057]">
                Palavras pensadas para acompanhar cada fase
              </p>
            </div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-6 py-20 sm:px-10 sm:py-24 lg:px-12"
          id="como-funciona"
        >
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#c1764e]">
              Simples assim
            </p>
            <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight text-[#293e35] sm:text-5xl">
              Três passos até um mundo novo
            </h2>
            <p className="mt-4 text-lg leading-7 text-[#6b776f]">
              A receita perfeita para transformar alguns minutos em uma
              lembrança especial.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {etapas.map((etapa) => (
              <article
                className="rounded-3xl border border-[#ebe8df] bg-white p-7 shadow-[0_12px_35px_-28px_rgba(40,56,46,0.3)]"
                key={etapa.numero}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${etapa.cor}`}
                    aria-hidden="true"
                  >
                    {etapa.icone}
                  </span>
                  <span className="font-serif text-3xl text-[#d9ddd4]">
                    {etapa.numero}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-[#344b40]">
                  {etapa.titulo}
                </h3>
                <p className="mt-3 leading-7 text-[#6b776f]">
                  {etapa.descricao}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-12 lg:pb-28"
          id="historia-exemplo"
        >
          <div className="rounded-[2rem] bg-[#e8eee1] p-8 sm:p-12">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#628265]">
              Um gostinho de magia
            </p>
            <blockquote className="mt-5 font-serif text-3xl leading-snug text-[#344b40] sm:text-4xl">
              “Naquela noite, Nina descobriu que as estrelas tinham perdido o
              caminho de casa…”
            </blockquote>
            <p className="mt-6 text-sm font-medium text-[#718074]">
              E foi assim que começou uma aventura inesquecível.
            </p>
          </div>
          <div className="max-w-xl lg:pl-8">
            <span className="text-3xl" aria-hidden="true">
              💫
            </span>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#293e35] sm:text-5xl">
              Uma história diferente a cada noite.
            </h2>
            <p className="mt-5 text-lg leading-8 text-[#6b776f]">
              De castelos nas nuvens a viagens pelo espaço, cada conto nasce
              das ideias da sua família — com espaço para imaginar, conversar e
              sonhar juntos.
            </p>
            <a
              className="mt-7 inline-flex items-center gap-2 font-semibold text-[#286b53] underline decoration-[#9ab5a1] decoration-2 underline-offset-4 transition hover:text-[#205640]"
              href="#como-funciona"
            >
              Quero conhecer
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="px-6 pb-16 sm:px-10 lg:px-12" id="criar">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#294f40] px-7 py-12 text-center text-white sm:px-12 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#d9e8d1]">
              A imaginação não tem hora
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl font-serif text-4xl font-semibold tracking-tight sm:text-5xl">
              Qual será a próxima aventura?
            </h2>
            <p className="mx-auto mt-4 max-w-xl leading-7 text-white/75">
              Descubra como uma ideia simples pode virar uma história feita
              para ler lado a lado.
            </p>
            <a
              className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#f5dfbd] px-6 py-3 font-semibold text-[#344b40] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              href="#como-funciona"
            >
              Vamos imaginar
              <span aria-hidden="true">✦</span>
            </a>
          </div>
        </section>
      </main>
      <footer className="border-t border-[#e9e5db] px-6 py-7 text-center text-sm text-[#718078]">
        <p>Era uma vez AI · Histórias para crescer, imaginar e sonhar.</p>
      </footer>
    </>
  );
}
