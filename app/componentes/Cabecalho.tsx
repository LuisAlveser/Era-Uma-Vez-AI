import { Dispatch, SetStateAction } from "react";

type AbaAtiva = {
    setAbativa: Dispatch<SetStateAction<boolean>>
}

export default function Cabecalho({ setAbativa }: AbaAtiva) {

    return (
        <header className="border-b border-[#e9e5db] bg-[#fbf9f4]/90">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-4 sm:px-10 md:flex-row lg:px-12">
                <a
                    aria-label="Era uma vez AI - início"
                    className="flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#286b53]"
                    href="#inicio"
                >
                    <span
                        aria-hidden="true"
                        className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#e7eee0] text-xl"
                    >
                        📖
                    </span>
                    <span className="font-serif text-xl font-semibold tracking-tight text-[#293e35]">
                        Era uma vez <span className="text-[#c1764e]">AI</span>
                    </span>
                </a>
                <nav
                    aria-label="Navegação principal"
                    className="flex flex-wrap items-center justify-center gap-1 sm:gap-2"
                >

                    <button
                        className="rounded-full cursor-pointer px-4 py-2.5 text-sm font-medium text-[#53645a] transition hover:bg-[#edf1e8] hover:text-[#286b53] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#286b53]"

                    >
                        Planos
                    </button>

                    <button onClick={() => { console.log("clicou"); setAbativa(true); }}
                        className="ml-1  cursor-pointer rounded-full bg-[#286b53] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#205640] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#286b53]"

                    >
                        Comece agora
                    </button>
                </nav>
            </div>
        </header>
    );
}