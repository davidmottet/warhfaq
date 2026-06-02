import { RULES_SECTIONS } from "@/lib/rules-data"
import SectionPageClient from "@/components/SectionPageClient"

export function generateStaticParams() {
  return RULES_SECTIONS.map((s) => ({ sectionId: s.id }))
}

export default function SectionPage({ params }: { params: { sectionId: string } }) {
  return <SectionPageClient sectionId={params.sectionId} />
}
