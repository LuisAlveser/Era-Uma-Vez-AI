import PainelCriancas from "../componentes/PainelCriancas";

export default function Home() {
    return (
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-20 pt-12 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:pb-28 lg:pt-20">
            <PainelCriancas usuario={"Carlos"} />
        </section>
    )
}