export interface ItemDef {
  id: string
  label: string
}

// 18.1 Estado mental
export const ESTADO_MENTAL_ITENS: ItemDef[] = [
  { id: "nivelConsciencia", label: "Nível de consciência" },
  { id: "orientacaoAutopsiquica", label: "Orientação autopsíquica" },
  { id: "orientacaoAlopsiquica", label: "Orientação alopsíquica" },
  { id: "atencao", label: "Atenção" },
  { id: "memoriaImediata", label: "Memória imediata" },
  { id: "memoriaRecente", label: "Memória recente" },
  { id: "memoriaRemota", label: "Memória remota" },
  { id: "linguagem", label: "Linguagem" },
  { id: "fala", label: "Fala" },
  { id: "compreensao", label: "Compreensão" },
  { id: "nomeacao", label: "Nomeação" },
  { id: "repeticao", label: "Repetição" },
  { id: "juizoCritico", label: "Juízo crítico" },
  { id: "pensamento", label: "Pensamento" },
  { id: "humor", label: "Humor" },
  { id: "afeto", label: "Afeto" },
  { id: "praxias", label: "Praxias" },
  { id: "gnosias", label: "Gnosias" },
]

// 18.2 Nervos cranianos
export const NERVOS_CRANIANOS: ItemDef[] = [
  { id: "I", label: "I – Olfatório" },
  { id: "II", label: "II – Óptico" },
  { id: "III", label: "III – Oculomotor" },
  { id: "IV", label: "IV – Troclear" },
  { id: "V", label: "V – Trigêmeo" },
  { id: "VI", label: "VI – Abducente" },
  { id: "VII", label: "VII – Facial" },
  { id: "VIII", label: "VIII – Vestibulococlear" },
  { id: "IX", label: "IX – Glossofaríngeo" },
  { id: "X", label: "X – Vago" },
  { id: "XI", label: "XI – Acessório" },
  { id: "XII", label: "XII – Hipoglosso" },
]

// 18.4 Coordenação
export const COORDENACAO_ITENS: ItemDef[] = [
  { id: "indiceNariz", label: "Prova índice-nariz" },
  { id: "indiceIndice", label: "Prova índice-índice" },
  { id: "calcanharJoelho", label: "Prova calcanhar-joelho" },
  { id: "diadococinesia", label: "Diadococinesia" },
  { id: "stewartHolmes", label: "Teste de Stewart-Holmes" },
  { id: "dismetria", label: "Dismetria" },
  { id: "ataxia", label: "Ataxia" },
]

// 18.5 Reflexos osteotendinosos (graduados 0 a 4+, bilateral)
export const REFLEXOS_OSTEOTENDINOSOS: ItemDef[] = [
  { id: "bicipital", label: "Bicipital" },
  { id: "tricipital", label: "Tricipital" },
  { id: "braquiorradial", label: "Braquiorradial" },
  { id: "patelar", label: "Patelar" },
  { id: "aquileu", label: "Aquileu" },
]

// 18.6 Reflexos superficiais e patológicos
export const REFLEXOS_SUPERFICIAIS_PATOLOGICOS: ItemDef[] = [
  { id: "cutaneoPlantar", label: "Reflexo cutâneo-plantar" },
  { id: "babinski", label: "Sinal de Babinski" },
  { id: "hoffman", label: "Sinal de Hoffman" },
  { id: "clonus", label: "Clônus" },
  { id: "cutaneoAbdominal", label: "Reflexos cutâneo-abdominais (se aplicável)" },
]

// 18.7 Sensibilidade
export const SENSIBILIDADE_ITENS: ItemDef[] = [
  { id: "tatil", label: "Tátil" },
  { id: "dolorosa", label: "Dolorosa" },
  { id: "termica", label: "Térmica" },
  { id: "vibratoria", label: "Vibratória" },
  { id: "proprioceptiva", label: "Proprioceptiva" },
  { id: "discriminativa", label: "Discriminativa" },
  { id: "estereognosia", label: "Estereognosia" },
  { id: "grafestesia", label: "Grafestesia" },
  { id: "extincaoSensitiva", label: "Extinção sensitiva" },
]

// 18.8 Sinais meníngeos e radiculares
export const SINAIS_MENINGEOS_RADICULARES: ItemDef[] = [
  { id: "rigidezNuca", label: "Rigidez de nuca" },
  { id: "kernig", label: "Sinal de Kernig" },
  { id: "brudzinski", label: "Sinal de Brudzinski" },
  { id: "lasegue", label: "Sinal de Lasègue" },
]

// 18.9 Equilíbrio e marcha
export const EQUILIBRIO_MARCHA_ITENS: ItemDef[] = [
  { id: "romberg", label: "Romberg" },
  { id: "rombergSensibilizado", label: "Romberg sensibilizado" },
  { id: "marchaNormal", label: "Marcha normal" },
  { id: "marchaAtaxica", label: "Marcha atáxica" },
  { id: "marchaParkinsoniana", label: "Marcha parkinsoniana" },
  { id: "marchaEscarvante", label: "Marcha escarvante" },
  { id: "marchaHemiparetica", label: "Marcha hemiparética" },
  { id: "marchaTalonante", label: "Marcha talonante" },
  { id: "marchaTandem", label: "Marcha em tandem" },
]

export const REFLEX_GRADE_OPTIONS = [
  { value: "0", label: "0" },
  { value: "1+", label: "1+" },
  { value: "2+", label: "2+" },
  { value: "3+", label: "3+" },
  { value: "4+", label: "4+" },
  { value: "na", label: "Não avaliado" },
]

export const MRC_OPTIONS = [
  { value: "0", label: "0" },
  { value: "1", label: "1" },
  { value: "2", label: "2" },
  { value: "3", label: "3" },
  { value: "4", label: "4" },
  { value: "5", label: "5" },
  { value: "na", label: "N/A" },
]

export const MRC_SEGMENTOS: { id: "msd" | "mse" | "mid" | "mie"; label: string }[] = [
  { id: "msd", label: "Membro superior direito" },
  { id: "mse", label: "Membro superior esquerdo" },
  { id: "mid", label: "Membro inferior direito" },
  { id: "mie", label: "Membro inferior esquerdo" },
]

export const MOTRICIDADE_ITENS_SIMPLES: ItemDef[] = [
  { id: "trofismo", label: "Trofismo muscular" },
  { id: "tonus", label: "Tônus muscular" },
  { id: "paresia", label: "Paresia" },
  { id: "plegia", label: "Plegia" },
  { id: "movimentosInvoluntarios", label: "Movimentos involuntários" },
  { id: "fasciculacoes", label: "Fasciculações" },
  { id: "tremores", label: "Tremores" },
  { id: "marcha", label: "Marcha" },
]
