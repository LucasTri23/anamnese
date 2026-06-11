import { Document, Page, StyleSheet, Text, View } from "@react-pdf/renderer"

import type { AnamnesisRecord, ProfessionalProfile } from "@/lib/types"

const styles = StyleSheet.create({
  page: {
    paddingTop: 40,
    paddingBottom: 50,
    paddingHorizontal: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    lineHeight: 1.4,
    color: "#1a1a1a",
  },
  header: {
    marginBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#cccccc",
    paddingBottom: 8,
  },
  title: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
  },
  subtitle: {
    fontSize: 9,
    color: "#555555",
    marginTop: 2,
  },
  block: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
    marginBottom: 3,
  },
  paragraph: {
    marginBottom: 2,
  },
  pageNumber: {
    position: "absolute",
    bottom: 24,
    right: 40,
    fontSize: 8,
    color: "#888888",
  },
})

function isHeadingLine(line: string, isFirstLine: boolean, hasMoreLines: boolean): boolean {
  if (!isFirstLine || !hasMoreLines) return false
  const trimmed = line.trim()
  if (!trimmed) return false
  return trimmed === trimmed.toUpperCase() && /[A-ZÀ-Ý]/.test(trimmed)
}

export interface AnamnesisPdfDocumentProps {
  reportText: string
  anamnesis: AnamnesisRecord
  profile?: ProfessionalProfile | null
}

export function AnamnesisPdfDocument({ reportText, anamnesis, profile }: AnamnesisPdfDocumentProps) {
  const patientName = anamnesis.patient_name?.trim() || "Sem nome"
  const blocks = reportText.split("\n\n")

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header} fixed>
          <Text style={styles.title}>Anamnese clínica — {patientName}</Text>
          {profile?.institution ? <Text style={styles.subtitle}>{profile.institution}</Text> : null}
          {profile?.full_name ? (
            <Text style={styles.subtitle}>
              {profile.full_name}
              {profile.professional_registration ? ` — ${profile.professional_registration}` : ""}
              {profile.specialty ? ` · ${profile.specialty}` : ""}
            </Text>
          ) : null}
        </View>

        {blocks.map((block, blockIndex) => {
          const lines = block.split("\n")
          return (
            <View key={blockIndex} style={styles.block} wrap={false}>
              {lines.map((line, lineIndex) => (
                <Text
                  key={lineIndex}
                  style={isHeadingLine(line, lineIndex === 0, lines.length > 1) ? styles.sectionTitle : styles.paragraph}
                >
                  {line}
                </Text>
              ))}
            </View>
          )
        })}

        <Text
          style={styles.pageNumber}
          fixed
          render={({ pageNumber, totalPages }) => `Página ${pageNumber} de ${totalPages}`}
        />
      </Page>
    </Document>
  )
}
