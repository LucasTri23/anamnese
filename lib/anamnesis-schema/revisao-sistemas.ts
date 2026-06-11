export interface SymptomDef {
  id: string
  label: string
}

export interface SystemDef {
  id: string
  label: string
  symptoms: SymptomDef[]
}

// 17 sistemas do interrogatório sintomatológico, com sintomas comuns por sistema
export const SISTEMAS: SystemDef[] = [
  {
    id: "geral",
    label: "Geral",
    symptoms: [
      { id: "febre", label: "Febre" },
      { id: "calafrios", label: "Calafrios" },
      { id: "sudorese_noturna", label: "Sudorese noturna" },
      { id: "perda_ponderal", label: "Perda ponderal" },
      { id: "ganho_ponderal", label: "Ganho ponderal" },
      { id: "astenia", label: "Astenia" },
      { id: "mal_estar", label: "Mal-estar geral" },
      { id: "alteracao_apetite", label: "Alteração de apetite" },
    ],
  },
  {
    id: "pele_anexos",
    label: "Pele e anexos",
    symptoms: [
      { id: "prurido", label: "Prurido" },
      { id: "lesoes_cutaneas", label: "Lesões cutâneas" },
      { id: "alteracao_cor_pele", label: "Alteração de cor da pele" },
      { id: "alteracao_unhas_cabelo", label: "Alterações de unhas/cabelo" },
      { id: "sudorese_excessiva", label: "Sudorese excessiva" },
    ],
  },
  {
    id: "cabeca_pescoco",
    label: "Cabeça e pescoço",
    symptoms: [
      { id: "cefaleia", label: "Cefaleia" },
      { id: "tontura", label: "Tontura" },
      { id: "massas_cervicais", label: "Massas cervicais" },
      { id: "dor_cervical", label: "Dor cervical" },
      { id: "rigidez_nuca", label: "Rigidez de nuca" },
    ],
  },
  {
    id: "olhos",
    label: "Olhos",
    symptoms: [
      { id: "dor_ocular", label: "Dor ocular" },
      { id: "hiperemia_ocular", label: "Vermelhidão/hiperemia ocular" },
      { id: "alteracao_visual", label: "Alteração visual" },
      { id: "diplopia", label: "Diplopia" },
      { id: "fotofobia", label: "Fotofobia" },
      { id: "lacrimejamento", label: "Lacrimejamento" },
    ],
  },
  {
    id: "ouvidos",
    label: "Ouvidos",
    symptoms: [
      { id: "hipoacusia", label: "Hipoacusia" },
      { id: "otalgia", label: "Otalgia" },
      { id: "zumbido", label: "Zumbido" },
      { id: "otorreia", label: "Otorreia" },
      { id: "vertigem", label: "Vertigem" },
    ],
  },
  {
    id: "nariz_seios",
    label: "Nariz e seios da face",
    symptoms: [
      { id: "obstrucao_nasal", label: "Obstrução nasal" },
      { id: "rinorreia", label: "Rinorreia" },
      { id: "espirros", label: "Espirros" },
      { id: "epistaxe", label: "Epistaxe" },
      { id: "dor_seios_face", label: "Dor em seios da face" },
      { id: "anosmia", label: "Anosmia" },
    ],
  },
  {
    id: "boca_garganta",
    label: "Boca e garganta",
    symptoms: [
      { id: "dor_garganta", label: "Dor de garganta" },
      { id: "disfagia", label: "Disfagia" },
      { id: "odinofagia", label: "Odinofagia" },
      { id: "rouquidao", label: "Rouquidão" },
      { id: "sangramento_gengival", label: "Sangramento gengival" },
      { id: "lesoes_orais", label: "Lesões orais" },
    ],
  },
  {
    id: "respiratorio",
    label: "Respiratório",
    symptoms: [
      { id: "tosse", label: "Tosse" },
      { id: "dispneia", label: "Dispneia" },
      { id: "sibilancia", label: "Sibilância" },
      { id: "dor_toracica_pleuritica", label: "Dor torácica pleurítica" },
      { id: "hemoptise", label: "Hemoptise" },
      { id: "expectoracao", label: "Expectoração" },
    ],
  },
  {
    id: "cardiovascular",
    label: "Cardiovascular",
    symptoms: [
      { id: "dor_toracica", label: "Dor torácica" },
      { id: "palpitacoes", label: "Palpitações" },
      { id: "dispneia_esforco", label: "Dispneia aos esforços" },
      { id: "ortopneia", label: "Ortopneia" },
      { id: "dispneia_paroxistica_noturna", label: "Dispneia paroxística noturna" },
      { id: "edema_mmii", label: "Edema de membros inferiores" },
      { id: "sincope", label: "Síncope" },
    ],
  },
  {
    id: "gastrointestinal",
    label: "Gastrointestinal",
    symptoms: [
      { id: "nauseas", label: "Náuseas" },
      { id: "vomitos", label: "Vômitos" },
      { id: "diarreia", label: "Diarreia" },
      { id: "constipacao", label: "Constipação" },
      { id: "dor_abdominal", label: "Dor abdominal" },
      { id: "pirose", label: "Pirose" },
      { id: "hematemese", label: "Hematêmese" },
      { id: "melena_enterorragia", label: "Melena/enterorragia" },
      { id: "ictericia_gi", label: "Icterícia" },
    ],
  },
  {
    id: "geniturinario",
    label: "Geniturinário",
    symptoms: [
      { id: "disuria", label: "Disúria" },
      { id: "polaciuria", label: "Polaciúria" },
      { id: "urgencia_urinaria", label: "Urgência urinária" },
      { id: "hematuria", label: "Hematúria" },
      { id: "noctúria", label: "Noctúria" },
      { id: "incontinencia_urinaria", label: "Incontinência urinária" },
      { id: "alteracao_jato_urinario", label: "Alteração do jato urinário" },
    ],
  },
  {
    id: "ginecologico_obstetrico",
    label: "Ginecológico/obstétrico",
    symptoms: [
      { id: "alteracoes_menstruais", label: "Alterações menstruais" },
      { id: "corrimento_vaginal", label: "Corrimento vaginal" },
      { id: "dor_pelvica", label: "Dor pélvica" },
      { id: "sangramento_pos_menopausa", label: "Sangramento pós-menopausa" },
      { id: "alteracoes_mamarias", label: "Alterações/lesões mamárias" },
    ],
  },
  {
    id: "musculoesqueletico",
    label: "Musculoesquelético",
    symptoms: [
      { id: "dor_articular", label: "Dor articular" },
      { id: "edema_articular", label: "Edema articular" },
      { id: "rigidez_matinal", label: "Rigidez matinal" },
      { id: "mialgia", label: "Mialgia" },
      { id: "limitacao_movimento", label: "Limitação de movimento" },
      { id: "fraqueza_muscular", label: "Fraqueza muscular" },
    ],
  },
  {
    id: "neurologico",
    label: "Neurológico",
    symptoms: [
      { id: "cefaleia_neuro", label: "Cefaleia" },
      { id: "tontura_neuro", label: "Tontura" },
      { id: "sincope_neuro", label: "Síncope" },
      { id: "convulsoes", label: "Convulsões" },
      { id: "alteracao_forca_sensibilidade", label: "Alteração de força/sensibilidade" },
      { id: "alteracao_fala", label: "Alteração da fala" },
      { id: "alteracao_equilibrio", label: "Alteração do equilíbrio" },
      { id: "perda_memoria", label: "Perda de memória" },
    ],
  },
  {
    id: "endocrino_metabolico",
    label: "Endócrino/metabólico",
    symptoms: [
      { id: "intolerancia_calor_frio", label: "Intolerância ao calor/frio" },
      { id: "polidipsia", label: "Polidipsia" },
      { id: "polifagia", label: "Polifagia" },
      { id: "poliuria", label: "Poliúria" },
      { id: "alteracao_peso_endocrino", label: "Alterações de peso" },
      { id: "alteracao_pele_cabelo", label: "Alterações de pele/cabelo" },
    ],
  },
  {
    id: "hematologico",
    label: "Hematológico",
    symptoms: [
      { id: "palidez", label: "Palidez" },
      { id: "sangramentos", label: "Sangramentos" },
      { id: "equimoses_faceis", label: "Equimoses fáceis" },
      { id: "linfadenopatia", label: "Linfadenopatia" },
      { id: "fadiga_hematologica", label: "Fadiga" },
    ],
  },
  {
    id: "psiquiatrico",
    label: "Psiquiátrico",
    symptoms: [
      { id: "humor_deprimido", label: "Humor deprimido" },
      { id: "ansiedade", label: "Ansiedade" },
      { id: "alteracoes_sono_psiq", label: "Alterações do sono" },
      { id: "ideacao_suicida", label: "Ideação suicida" },
      { id: "alucinacoes", label: "Alucinações" },
      { id: "alteracoes_comportamento", label: "Alterações de comportamento" },
    ],
  },
]
