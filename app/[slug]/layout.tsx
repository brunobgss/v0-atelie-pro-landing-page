import { Metadata } from "next"
import { seoPages } from "@/lib/seo-pages-config"
import { notFound } from "next/navigation"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const pageConfig = seoPages[slug]

  if (!pageConfig) {
    return {}
  }

  return {
    title: pageConfig.title,
    description: pageConfig.description,
    alternates: {
      canonical: `https://www.ateliepro.online/${slug}`,
    },
    openGraph: {
      title: pageConfig.title,
      description: pageConfig.description,
      url: `https://www.ateliepro.online/${slug}`,
      type: "website",
      locale: "pt_BR",
      siteName: "Ateliê Pro",
      images: [
        {
          url: "https://www.ateliepro.online/dashboard-screenshot.png",
          width: 1200,
          height: 630,
          alt: "Ateliê Pro",
        },
      ],
    },
  }
}

export function generateStaticParams() {
  return Object.keys(seoPages).map((slug) => ({
    slug,
  }))
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
