import Link from "next/link"

export const metadata = {
  title: "Termos de Uso — Anamnese Digital",
}

export default function TermosPage() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-4 px-4 py-10 text-sm leading-relaxed">
      <Link href="/" className="text-sm text-muted-foreground underline underline-offset-4">
        Voltar
      </Link>
      <h1 className="text-2xl font-semibold">Termos de Uso</h1>
      <p className="text-muted-foreground">
        Ao criar uma conta e utilizar a plataforma Anamnese Digital, você concorda com os
        termos descritos abaixo.
      </p>

      <h2 className="font-medium">1. Natureza da ferramenta</h2>
      <p className="text-muted-foreground">
        A Anamnese Digital é uma ferramenta de apoio à documentação clínica, destinada a
        profissionais de saúde para registro estruturado de anamneses. Ela não realiza
        diagnósticos, não substitui o julgamento clínico do profissional e não deve ser
        utilizada como única fonte para decisões de tratamento.
      </p>

      <h2 className="font-medium">2. Uso adequado</h2>
      <p className="text-muted-foreground">
        O usuário se compromete a utilizar a plataforma exclusivamente para fins lícitos e
        profissionais, inserindo dados de pacientes apenas com o devido consentimento e em
        conformidade com as normas éticas e legais aplicáveis à sua área de atuação.
      </p>

      <h2 className="font-medium">3. Responsabilidade pelo conteúdo</h2>
      <p className="text-muted-foreground">
        O profissional cadastrado é o único responsável pela exatidão, veracidade e
        atualização dos dados inseridos, bem como pela guarda e confidencialidade de suas
        credenciais de acesso.
      </p>

      <h2 className="font-medium">4. Disponibilidade do serviço</h2>
      <p className="text-muted-foreground">
        Empenhamo-nos para manter a plataforma disponível e os dados íntegros, porém não
        garantimos disponibilidade ininterrupta. Recomenda-se que relatórios finalizados
        sejam exportados e armazenados conforme as políticas de retenção da instituição do
        profissional.
      </p>

      <h2 className="font-medium">5. Privacidade</h2>
      <p className="text-muted-foreground">
        O tratamento de dados pessoais e de saúde é regido pela nossa{" "}
        <Link href="/privacidade" className="underline underline-offset-4">
          Política de Privacidade
        </Link>
        , em conformidade com a LGPD.
      </p>

      <h2 className="font-medium">6. Alterações</h2>
      <p className="text-muted-foreground">
        Estes termos podem ser atualizados periodicamente. O uso continuado da plataforma
        após alterações implica concordância com os novos termos.
      </p>
    </div>
  )
}
