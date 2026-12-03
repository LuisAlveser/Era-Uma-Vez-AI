-- CreateEnum
CREATE TYPE "Plano" AS ENUM ('GRATIS', 'BASICO', 'PRO');

-- CreateTable
CREATE TABLE "Usuario" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "senha" TEXT NOT NULL,
    "plano" "Plano" NOT NULL,
    "historias_salvas" INTEGER NOT NULL DEFAULT 3,
    "historias_geradas" INTEGER NOT NULL DEFAULT 3,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemasFavoritos" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "TemasFavoritos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TemasEvitar" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,

    CONSTRAINT "TemasEvitar_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Crianca" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "idade" TEXT NOT NULL,
    "paginas" INTEGER NOT NULL DEFAULT 5,
    "usuarioid" TEXT NOT NULL,

    CONSTRAINT "Crianca_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PaginaHistoria" (
    "id" TEXT NOT NULL,
    "numero" INTEGER NOT NULL,
    "texto" TEXT NOT NULL,
    "imagem_url" TEXT,
    "historia_id" TEXT NOT NULL,

    CONSTRAINT "PaginaHistoria_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Historia" (
    "id" TEXT NOT NULL,
    "titulo" TEXT NOT NULL,
    "crianca_id" TEXT NOT NULL,
    "temas_identificados" TEXT[],
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Historia_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_CriancaToTemasFavoritos" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CriancaToTemasFavoritos_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_CriancaToTemasEvitar" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_CriancaToTemasEvitar_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

-- CreateIndex
CREATE INDEX "_CriancaToTemasFavoritos_B_index" ON "_CriancaToTemasFavoritos"("B");

-- CreateIndex
CREATE INDEX "_CriancaToTemasEvitar_B_index" ON "_CriancaToTemasEvitar"("B");

-- AddForeignKey
ALTER TABLE "Crianca" ADD CONSTRAINT "Crianca_usuarioid_fkey" FOREIGN KEY ("usuarioid") REFERENCES "Usuario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PaginaHistoria" ADD CONSTRAINT "PaginaHistoria_historia_id_fkey" FOREIGN KEY ("historia_id") REFERENCES "Historia"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Historia" ADD CONSTRAINT "Historia_crianca_id_fkey" FOREIGN KEY ("crianca_id") REFERENCES "Crianca"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CriancaToTemasFavoritos" ADD CONSTRAINT "_CriancaToTemasFavoritos_A_fkey" FOREIGN KEY ("A") REFERENCES "Crianca"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CriancaToTemasFavoritos" ADD CONSTRAINT "_CriancaToTemasFavoritos_B_fkey" FOREIGN KEY ("B") REFERENCES "TemasFavoritos"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CriancaToTemasEvitar" ADD CONSTRAINT "_CriancaToTemasEvitar_A_fkey" FOREIGN KEY ("A") REFERENCES "Crianca"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_CriancaToTemasEvitar" ADD CONSTRAINT "_CriancaToTemasEvitar_B_fkey" FOREIGN KEY ("B") REFERENCES "TemasEvitar"("id") ON DELETE CASCADE ON UPDATE CASCADE;
