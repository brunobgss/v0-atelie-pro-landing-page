"use client"

import { SEOPageConfig } from "@/lib/seo-pages-config"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, CheckCircle2 } from "lucide-react"
import Link from "next/link"
import { Header } from "@/components/header"
import { VideoDemoSection } from "@/components/video-demo-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { PricingSection } from "@/components/pricing-section"
import { FAQSection } from "@/components/faq-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloatingButton } from "@/components/whatsapp-floating-button"

export function SEOPageTemplate({ pageConfig }: { pageConfig: SEOPageConfig }) {
  const ctaUrl = `https://app.ateliepro.online/cadastro?source=${pageConfig.slug}`

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 py-16 md:py-32">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 right-10 w-96 h-96 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-br from-violet-500/15 to-fuchsia-500/15 rounded-full blur-3xl" />
          </div>

          <div className="container relative px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-5xl text-center">
              <Badge
                variant="secondary"
                className="mb-6 md:mb-6 px-6 py-3 text-xs sm:text-sm font-medium bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm border border-purple-400/30 text-white shadow-xl shadow-purple-500/25 hover:shadow-2xl hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
              >
                <Sparkles className="w-4 h-4 mr-2 inline animate-pulse" />7
                dias grátis • Sem cartão • Sem compromisso
              </Badge>

              <h1 className="mb-6 md:mb-6 text-2xl font-bold tracking-tight text-balance text-white sm:text-3xl md:text-5xl lg:text-6xl font-sans animate-fade-in leading-snug">
                {pageConfig.h1}
              </h1>

              <p className="mb-10 md:mb-10 text-base text-pretty text-purple-100 sm:text-lg md:text-xl max-w-3xl mx-auto leading-relaxed animate-fade-in">
                {pageConfig.subtitle}
              </p>

              <div className="flex flex-col gap-4 sm:flex-row sm:gap-4 items-center justify-center mb-12 md:mb-16 animate-fade-in w-full sm:w-auto">
                <Button
                  size="lg"
                  asChild
                  className="w-full sm:w-auto text-base px-10 h-12 sm:h-14 shadow-2xl shadow-pink-500/40 hover:shadow-3xl hover:shadow-pink-500/60 hover:scale-105 transition-all duration-300 bg-pink-600 hover:bg-pink-700 text-white font-semibold border-0"
                >
                  <Link href={ctaUrl} target="_blank" rel="noopener noreferrer" data-analytics={`cta-seo-${pageConfig.slug}`}>
                    <Sparkles className="w-5 h-5 mr-2" />
                    {pageConfig.finalCta.button}
                  </Link>
                </Button>
              </div>

              <p className="text-xs sm:text-sm text-purple-200/80 text-center mb-16 md:mb-20 animate-fade-in leading-relaxed px-2">
                🔒 No 6º dia você recebe um e-mail de aviso que o teste está acabando. Para continuar usando, escolha um plano. Sem compromisso antes disso.
              </p>
            </div>
          </div>
        </section>

        {/* Problems Section */}
        <section className="py-16 md:py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-slate-900">
                {pageConfig.problems.title}
              </h2>

              <div className="grid md:grid-cols-1 gap-6">
                {pageConfig.problems.items.map((problem, index) => (
                  <div key={index} className="flex gap-4 p-6 bg-white rounded-xl border border-purple-200/30 shadow-sm hover:shadow-md transition-all">
                    <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-red-100">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                    <p className="text-slate-700 leading-relaxed">{problem}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section className="py-16 md:py-20 lg:py-28 bg-white">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-slate-900">
                {pageConfig.solutions.title}
              </h2>

              <div className="grid gap-4 md:gap-6">
                {pageConfig.solutions.items.map((solution, index) => (
                  <div key={index} className="flex gap-4 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200/50">
                    <div className="flex-shrink-0 h-6 w-6 flex items-center justify-center">
                      <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                    </div>
                    <p className="text-slate-700 leading-relaxed">{solution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Demo Video */}
        <VideoDemoSection />

        {/* Get Started Steps */}
        <section className="py-16 md:py-20 lg:py-28 bg-slate-50">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-slate-900">
                Comece em 3 passos
              </h2>

              <div className="grid md:grid-cols-3 gap-6">
                {pageConfig.steps.map((step, index) => (
                  <div key={index} className="flex flex-col items-center text-center">
                    <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 text-white font-bold text-xl mb-4">
                      {index + 1}
                    </div>
                    <p className="text-slate-700 leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <TestimonialsSection />

        {/* Pricing */}
        <PricingSection />

        {/* FAQ */}
        <section className="py-16 md:py-20 lg:py-28 bg-gradient-to-b from-slate-50 via-white to-slate-50">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16 text-slate-900">
                Perguntas frequentes
              </h2>

              <div className="space-y-4">
                {pageConfig.faq.map((item, index) => (
                  <details
                    key={index}
                    className="group border border-purple-200/30 rounded-lg p-4 hover:bg-purple-50/50 transition-colors"
                  >
                    <summary className="flex items-center justify-between cursor-pointer font-semibold text-slate-900">
                      {item.question}
                      <span className="transition-transform group-open:rotate-180">▼</span>
                    </summary>
                    <p className="mt-4 text-slate-700 leading-relaxed">{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-16 md:py-20 lg:py-28 bg-gradient-to-br from-purple-900 via-slate-900 to-purple-900">
          <div className="container px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{pageConfig.finalCta.text}</h2>

              <Button
                size="lg"
                asChild
                className="bg-pink-600 hover:bg-pink-700 text-white shadow-2xl shadow-pink-500/40 hover:shadow-3xl hover:shadow-pink-500/60 hover:scale-105 transition-all duration-300"
              >
                <Link href={ctaUrl} target="_blank" rel="noopener noreferrer" data-analytics={`cta-final-seo-${pageConfig.slug}`}>
                  <Sparkles className="w-5 h-5 mr-2" />
                  {pageConfig.finalCta.button}
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </div>
  )
}

import { AlertCircle } from "lucide-react"
