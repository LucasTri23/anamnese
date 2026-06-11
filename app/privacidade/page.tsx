import Link from "next/link"

export const metadata = {
  title: "Política de Privacidade — Anamnese Digital",
}

export default function PrivacidadePage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-10 text-sm leading-relaxed">
      <Link href="/" className="text-sm text-muted-foreground underline underline-offset-4">
        Voltar
      </Link>
      <h1 className="text-2xl font-semibold">Política de Privacidade</h1>
      <p className="text-muted-foreground">
        Esta plataforma foi desenvolvida para auxiliar profissionais de saúde na elaboração e
        organização de anamneses clínicas, em conformidade com a Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018 — LGPD).
      </p>

      <h2 className="font-medium">1. Dados coletados</h2>
      <p className="text-muted-foreground">
        Coletamos os dados de cadastro do profissional (nome, e-mail, registro profissional,
        especialidade, instituição) e os dados clínicos inseridos nas anamneses, incluindo
        informações sensíveis sobre pacientes (dados de saúde), conforme inserido pelo
        profissional responsável.
      </p>

      <h2 className="font-medium">2. Finalidade do tratamento</h2>
      <p className="text-muted-foreground">
        Os dados são utilizados exclusivamente para permitir o registro, a organização, a
        edição e a geração de relatórios de anamnese pelo profissional que os inseriu. Não
        compartilhamos dados com terceiros para fins comerciais.
      </p>

      <h2 className="font-medium">3. Armazenamento e segurança</h2>
      <p className="text-muted-foreground">
        Os dados são armazenados em banco de dados protegido por autenticação e por políticas
        de segurança em nível de linha (Row Level Security), que garantem que cada
        profissional tenha acesso somente às suas próprias anamneses.
      </p>

      <h2 className="font-medium">4. Direitos do titular</h2>
      <p className="text-muted-foreground">
        O profissional pode, a qualquer momento, editar ou excluir as anamneses cadastradas,
        bem como solicitar a exclusão completa de sua conta e de todos os dados associados na
        página{" "}
        <Link href="/perfil" className="underline underline-offset-4">
          Meu perfil
        </Link>
        .
      </p>

      <h2 className="font-medium">5. Responsabilidade</h2>
      <p className="text-muted-foreground">
        O profissional cadastrado é o responsável pela veracidade, pela confidencialidade e
        pelo consentimento dos pacientes em relação aos dados de saúde inseridos nesta
        plataforma. Esta ferramenta é um apoio à documentação clínica e não substitui o
        julgamento profissional.
      </p>
    </div>
  )
}
