// Tipos compartilhados do domínio de anamnese

export type ExamStatus = "normal" | "alterado" | "nao_avaliado"
export type PresenceStatus = "presente" | "ausente" | "nao_avaliado"
export type SymptomStatus = "presente" | "ausente" | "nao_investigado"
export type ReflexGrade = "0" | "1+" | "2+" | "3+" | "4+" | "na"
export type MrcScore = "0" | "1" | "2" | "3" | "4" | "5" | "na"
export type SuspeicaoGrau = "baixo" | "moderado" | "alto"
export type AnamnesisStatus = "draft" | "finalized"

export interface ExamItemValue {
  status?: ExamStatus | PresenceStatus | string
  descricao?: string
}

export interface SensoryItemValue extends ExamItemValue {
  topografia?: string
}

export interface SymptomValue {
  status?: SymptomStatus
  observacao?: string
}

export interface SystemReviewValue {
  negaSintomas?: boolean
  sintomas?: Record<string, SymptomValue>
  observacoes?: string
}

export interface RevisaoSistemasData {
  sistemas: Record<string, SystemReviewValue>
}

export interface MedicationItem {
  id: string
  nome?: string
  dose?: string
  frequencia?: string
  tempoUso?: string
  observacoes?: string
}

export interface FamilyHistoryItem {
  id: string
  condicao?: string
  parentesco?: string
  idadeDiagnostico?: string
  situacaoAtual?: string
  observacoes?: string
}

export interface MrcStrengthValue {
  msd?: MrcScore
  mse?: MrcScore
  mid?: MrcScore
  mie?: MrcScore
}

export interface ReflexValue {
  direito?: ReflexGrade
  esquerdo?: ReflexGrade
}

// 7. Identificação do paciente
export interface IdentificacaoData {
  nomeCompleto?: string
  idade?: string
  dataNascimento?: string
  sexo?: string
  identidadeGenero?: string
  estadoCivil?: string
  profissao?: string
  escolaridade?: string
  naturalidade?: string
  procedencia?: string
  religiao?: string
  acompanhante?: string
  grauParentescoAcompanhante?: string
  grauConfiabilidade?: string
  dataAvaliacao?: string
  horarioAvaliacao?: string
  localAvaliacao?: string
  fonteInformacoes?: string
  fonteInformacoesOutro?: string
  fraseIdentificacao?: string
  fraseEditadaManualmente?: boolean
  observacoes?: string
}

// 8. Queixa principal
export interface QueixaPrincipalData {
  texto?: string
  duracao?: string
  registroAspas?: string
  observacoes?: string
}

// 9. História da doença atual
export interface HdaData {
  inicioSintomas?: string
  modoInicio?: string
  localizacao?: string
  irradiacao?: string
  caracteristica?: string
  intensidade?: string
  frequencia?: string
  duracao?: string
  fatoresMelhora?: string
  fatoresPiora?: string
  sintomasAssociados?: string
  evolucao?: string
  tratamentosRealizados?: string
  medicamentosUtilizados?: string
  respostaTratamento?: string
  episodiosPrevios?: string
  impactoFuncional?: string
  narrativaLivre?: string
}

// 11. Antecedentes pessoais fisiológicos
export interface AntecedentesFisiologicosData {
  gestacaoParto?: string
  desenvolvimentoNeuropsicomotor?: string
  vacinacao?: string
  sono?: string
  alimentacao?: string
  atividadeFisica?: string
  cicloMenstrual?: string
  gestacoesPartosAbortos?: string
  historiaSexual?: string
  observacoes?: string
}

// 12. Antecedentes pessoais patológicos
export interface AntecedentesPatologicosData {
  doencasPrevias?: string
  internacoes?: string
  cirurgias?: string
  traumas?: string
  alergias?: string
  usoContinuoMedicamentos?: boolean
  medicamentos?: MedicationItem[]
  transfusoes?: string
  doencasInfectocontagiosas?: string
  doencasCronicas?: string
  comorbidades?: string
  historicoPsiquiatrico?: string
  historicoOncologico?: string
  observacoes?: string
}

// 13. Antecedentes familiares
export interface AntecedentesFamiliaresData {
  historico?: FamilyHistoryItem[]
  observacoes?: string
}

// 14. Hábitos de vida
export interface HabitosVidaData {
  tabagismoStatus?: string
  cargaTabagica?: string
  etilismo?: string
  drogasIlicitas?: string
  drogasTipo?: string
  drogasFrequencia?: string
  atividadeFisica?: string
  alimentacao?: string
  sono?: string
  trabalho?: string
  exposicaoOcupacional?: string
  lazer?: string
  redeApoio?: string
  observacoes?: string
}

// 15. Condições socioeconômicas
export interface CondicoesSocioeconomicasData {
  moradia?: string
  numeroMoradores?: string
  saneamentoBasico?: string
  aguaTratada?: string
  rendaFamiliar?: string
  escolaridade?: string
  ocupacao?: string
  acessoServicosSaude?: string
  transporte?: string
  situacaoFamiliar?: string
  cuidador?: string
  observacoes?: string
}

// 16. Exame físico geral
export interface SinaisVitais {
  pa?: string
  fc?: string
  fr?: string
  temperatura?: string
  saturacao?: string
  peso?: string
  altura?: string
  imc?: string
  dor?: string
}

export interface ExameFisicoGeralData {
  estadoGeral?: string
  nivelConsciencia?: string
  orientacao?: string
  facies?: string
  atitude?: string
  decubito?: string
  estadoNutricional?: string
  hidratacao?: string
  coloracaoPele?: string
  mucosas?: string
  cianose?: string
  icterícia?: string
  edema?: string
  linfonodos?: string
  sinaisVitais?: SinaisVitais
  observacoes?: string
}

// 17. Exame físico segmentar
export interface ExameFisicoSegmentarData {
  segmentos: Record<string, ExamItemValue>
  observacoes?: string
}

// 18. Exame neurológico
export interface ExameNeurologicoData {
  estadoMental: Record<string, ExamItemValue>
  nervosCranianos: Record<string, ExamItemValue>
  motricidade: {
    trofismo?: ExamItemValue
    tonus?: ExamItemValue
    forca?: MrcStrengthValue
    paresia?: ExamItemValue
    plegia?: ExamItemValue
    movimentosInvoluntarios?: ExamItemValue
    fasciculacoes?: ExamItemValue
    tremores?: ExamItemValue
    marcha?: ExamItemValue
  }
  coordenacao: Record<string, ExamItemValue>
  reflexosOsteotendinosos: Record<string, ReflexValue>
  reflexosSuperficiaisPatologicos: Record<string, ExamItemValue>
  sensibilidade: Record<string, SensoryItemValue>
  sinaisMeningeosRadiculares: Record<string, ExamItemValue>
  equilibrioMarcha: Record<string, ExamItemValue>
  observacoes?: string
}

// 19. Hipóteses diagnósticas
export interface HipotesesDiagnosticasData {
  hipotesePrincipal?: string
  hipotesesDiferenciais?: string
  justificativaClinica?: string
  cid?: string
  grauSuspeicao?: SuspeicaoGrau | string
}

// 20. Conduta
export interface CondutaData {
  examesSolicitados?: string
  medicacoesPrescritas?: string
  orientacoes?: string
  encaminhamentos?: string
  retorno?: string
  sinaisAlarme?: string
  planoTerapeutico?: string
  observacoes?: string
}

// Estrutura completa do formulário
export interface AnamnesisData {
  identificacao: IdentificacaoData
  queixaPrincipal: QueixaPrincipalData
  hda: HdaData
  revisaoSistemas: RevisaoSistemasData
  antecedentesFisiologicos: AntecedentesFisiologicosData
  antecedentesPatologicos: AntecedentesPatologicosData
  antecedentesFamiliares: AntecedentesFamiliaresData
  habitosVida: HabitosVidaData
  condicoesSocioeconomicas: CondicoesSocioeconomicasData
  exameFisicoGeral: ExameFisicoGeralData
  exameFisicoSegmentar: ExameFisicoSegmentarData
  exameNeurologico: ExameNeurologicoData
  hipotesesDiagnosticas: HipotesesDiagnosticasData
  conduta: CondutaData
}

export interface ProfessionalProfile {
  id: string
  full_name?: string | null
  professional_registration?: string | null
  specialty?: string | null
  institution?: string | null
  signature_text?: string | null
  consent_accepted_at?: string | null
  created_at?: string
  updated_at?: string
}

export interface AnamnesisRecord {
  id: string
  user_id: string
  patient_name: string | null
  status: AnamnesisStatus
  data: AnamnesisData
  report_text: string | null
  report_generated_at: string | null
  created_at: string
  updated_at: string
}

export type SectionId =
  | "identificacao"
  | "queixaPrincipal"
  | "hda"
  | "revisaoSistemas"
  | "antecedentesFisiologicos"
  | "antecedentesPatologicos"
  | "antecedentesFamiliares"
  | "habitosVida"
  | "condicoesSocioeconomicas"
  | "exameFisicoGeral"
  | "exameFisicoSegmentar"
  | "exameNeurologico"
  | "hipotesesDiagnosticas"
  | "conduta"
