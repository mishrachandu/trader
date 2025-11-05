import Header from "@/components/header"
import AboutSection from "@/components/about-section"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "About Samrat Trader - Trading Experience & Background",
  description: "Learn about Samrat Trader's 7+ years of experience, training methodology, and proven track record.",
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section for About Page */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-secondary/10 chart-pattern">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Meet <span className="text-primary">Samrat Trader</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            7+ years of trading experience, 10,000+ students trained, and a commitment to helping traders achieve their
            financial goals
          </p>
        </div>
      </section>

      <AboutSection />

      {/* Experience Timeline */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            Trading <span className="text-primary">Journey</span>
          </h2>

          <div className="space-y-8">
            {[
              {
                year: "2017",
                title: "Started Trading",
                desc: "Began trading journey with stock market basics and technical analysis",
              },
              {
                year: "2019",
                title: "First Course Launched",
                desc: "Created beginner trading course for local trading community",
              },
              {
                year: "2021",
                title: "10K+ Students",
                desc: "Reached milestone of training over 10,000 successful traders",
              },
              {
                year: "2024",
                title: "Global Recognition",
                desc: "Featured in top finance platforms and expanded mentorship program",
              },
            ].map((milestone, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                    <span className="text-primary font-bold">{milestone.year}</span>
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-xl font-bold text-foreground">{milestone.title}</h3>
                  <p className="text-muted-foreground mt-2">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trading Philosophy */}
      <section className="py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Trading <span className="text-primary">Philosophy</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Discipline", desc: "Stick to your trading plan and rules, no matter what the market does." },
              {
                title: "Risk Management",
                desc: "Protect your capital first, profit second. Never risk what you can't afford to lose.",
              },
              {
                title: "Continuous Learning",
                desc: "Markets evolve, and successful traders stay ahead by constantly improving their skills.",
              },
            ].map((philosophy, idx) => (
              <Card key={idx} className="bg-card border-border p-8 text-center space-y-4">
                <div className="text-4xl">💡</div>
                <h3 className="text-xl font-bold text-foreground">{philosophy.title}</h3>
                <p className="text-muted-foreground">{philosophy.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
