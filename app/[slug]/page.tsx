import { seoPages } from "@/lib/seo-pages-config"
import { SEOPageTemplate } from "@/components/seo-page-template"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ slug: string }>
}

export default async function SEOPage({ params }: Props) {
  const { slug } = await params
  const pageConfig = seoPages[slug]

  if (!pageConfig) {
    notFound()
  }

  // Generate FAQ JSON-LD Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <SEOPageTemplate pageConfig={pageConfig} />
    </>
  )
}
