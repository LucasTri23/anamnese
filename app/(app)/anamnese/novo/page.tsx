import { createAnamnesis } from "@/lib/actions/anamnesis"

export default async function NovaAnamnesePage() {
  await createAnamnesis()
  return null
}
