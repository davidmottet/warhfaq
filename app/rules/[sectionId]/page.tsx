import { RULES_SECTIONS } from "@/lib/rules-data"
import SectionPageClient from "@/components/SectionPageClient"

export function generateStaticParams() {
  return RULES_SECTIONS.map((s) => ({ sectionId: s.id }))
}

export default async function SectionPage({ params }: { params: Promise<{ sectionId: string }> }) {
  const { sectionId } = await params
  return <SectionPageClient sectionId={sectionId} />
}
