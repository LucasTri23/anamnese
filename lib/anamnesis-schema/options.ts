// Listas de opções reutilizadas pelos campos de seleção/rádio do formulário

export interface Option {
  value: string
  label: string
}

export const SEXO_OPTIONS: Option[] = [
  { value: "feminino", label: "Feminino" },
  { value: "masculino", label: "Masculino" },
  { value: "intersexo", label: "Intersexo" },
]

export const IDENTIDADE_GENERO_OPTIONS: Option[] = [
  { value: "cisgenero", label: "Cisgênero" },
  { value: "transgenero", label: "Transgênero" },
  { value: "nao_binario", label: "Não binário" },
  { value: "outro", label: "Outro" },
  { value: "nao_informado", label: "Prefere não informar" },
]

export const ESTADO_CIVIL_OPTIONS: Option[] = [
  { value: "solteiro", label: "Solteiro(a)" },
  { value: "casado", label: "Casado(a)" },
  { value: "uniao_estavel", label: "União estável" },
  { value: "divorciado", label: "Divorciado(a)" },
  { value: "viuvo", label: "Viúvo(a)" },
  { value: "outro", label: "Outro" },
]

export const ESCOLARIDADE_OPTIONS: Option[] = [
  { value: "analfabeto", label: "Analfabeto(a)" },
  { value: "fundamental_incompleto", label: "Ensino fundamental incompleto" },
  { value: "fundamental_completo", label: "Ensino fundamental completo" },
  { value: "medio_incompleto", label: "Ensino médio incompleto" },
  { value: "medio_completo", label: "Ensino médio completo" },
  { value: "superior_incompleto", label: "Ensino superior incompleto" },
  { value: "superior_completo", label: "Ensino superior completo" },
  { value: "pos_graduacao", label: "Pós-graduação" },
]

export const GRAU_CONFIABILIDADE_OPTIONS: Option[] = [
  { value: "confiavel", label: "Confiável" },
  { value: "parcialmente_confiavel", label: "Parcialmente confiável" },
  { value: "nao_confiavel", label: "Não confiável" },
]

export const FONTE_INFORMACOES_OPTIONS: Option[] = [
  { value: "paciente", label: "Paciente" },
  { value: "acompanhante", label: "Acompanhante" },
  { value: "prontuario", label: "Prontuário" },
  { value: "outro", label: "Outro" },
]

export const MODO_INICIO_OPTIONS: Option[] = [
  { value: "subito", label: "Súbito" },
  { value: "gradual", label: "Gradual" },
  { value: "insidioso", label: "Insidioso" },
]

export const TABAGISMO_OPTIONS: Option[] = [
  { value: "nunca_fumou", label: "Nunca fumou" },
  { value: "tabagista_atual", label: "Tabagista atual" },
  { value: "ex_tabagista", label: "Ex-tabagista" },
]

export const ETILISMO_OPTIONS: Option[] = [
  { value: "nao", label: "Não" },
  { value: "social", label: "Social" },
  { value: "frequente", label: "Frequente" },
  { value: "abusivo", label: "Abusivo" },
]

export const SIM_NAO_OPTIONS: Option[] = [
  { value: "sim", label: "Sim" },
  { value: "nao", label: "Não" },
]

export const ATIVIDADE_FISICA_OPTIONS: Option[] = [
  { value: "regular", label: "Regular" },
  { value: "irregular", label: "Irregular" },
  { value: "sedentario", label: "Sedentário" },
]

export const NIVEL_CONSCIENCIA_OPTIONS: Option[] = [
  { value: "alerta", label: "Alerta" },
  { value: "sonolento", label: "Sonolento" },
  { value: "torporoso", label: "Torporoso" },
  { value: "comatoso", label: "Comatoso" },
]

export const ORIENTACAO_OPTIONS: Option[] = [
  { value: "orientado", label: "Orientado em tempo e espaço" },
  { value: "parcialmente_orientado", label: "Parcialmente orientado" },
  { value: "desorientado", label: "Desorientado" },
]

export const ESTADO_NUTRICIONAL_OPTIONS: Option[] = [
  { value: "eutrofico", label: "Eutrófico" },
  { value: "desnutrido", label: "Desnutrido" },
  { value: "sobrepeso", label: "Sobrepeso" },
  { value: "obeso", label: "Obeso" },
]

export const HIDRATACAO_OPTIONS: Option[] = [
  { value: "hidratado", label: "Hidratado" },
  { value: "desidratado_leve", label: "Desidratado (leve)" },
  { value: "desidratado_moderado", label: "Desidratado (moderado)" },
  { value: "desidratado_grave", label: "Desidratado (grave)" },
]

export const PRESENTE_AUSENTE_OPTIONS: Option[] = [
  { value: "presente", label: "Presente" },
  { value: "ausente", label: "Ausente" },
  { value: "nao_avaliado", label: "Não avaliado" },
]

export const EXAM_STATUS_OPTIONS: Option[] = [
  { value: "normal", label: "Normal" },
  { value: "alterado", label: "Alterado" },
  { value: "nao_avaliado", label: "Não avaliado" },
]

export const COLORACAO_PELE_OPTIONS: Option[] = [
  { value: "normocorada", label: "Normocorada" },
  { value: "hipocorada", label: "Hipocorada" },
  { value: "ictérica", label: "Ictérica" },
  { value: "cianótica", label: "Cianótica" },
]

export const GRAU_SUSPEICAO_OPTIONS: Option[] = [
  { value: "baixo", label: "Baixo" },
  { value: "moderado", label: "Moderado" },
  { value: "alto", label: "Alto" },
]

export const FAMILY_CONDITION_OPTIONS: Option[] = [
  { value: "hipertensao", label: "Hipertensão arterial" },
  { value: "diabetes", label: "Diabetes mellitus" },
  { value: "cardiopatias", label: "Cardiopatias" },
  { value: "avc", label: "AVC" },
  { value: "cancer", label: "Câncer" },
  { value: "doencas_neurologicas", label: "Doenças neurológicas" },
  { value: "doencas_psiquiatricas", label: "Doenças psiquiátricas" },
  { value: "doencas_geneticas", label: "Doenças genéticas" },
  { value: "morte_subita", label: "Morte súbita" },
  { value: "outras", label: "Outras" },
]

export const PARENTESCO_OPTIONS: Option[] = [
  { value: "pai", label: "Pai" },
  { value: "mae", label: "Mãe" },
  { value: "irmao", label: "Irmão/Irmã" },
  { value: "avo", label: "Avô/Avó" },
  { value: "tio", label: "Tio/Tia" },
  { value: "filho", label: "Filho/Filha" },
  { value: "outro", label: "Outro" },
]
