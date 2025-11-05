import Header from "@/components/header"
import CoursesSection from "@/components/courses-section"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "Trading Courses - Learn from Samrat Trader",
  description: "Beginner, advanced, and mentorship trading courses. Learn proven strategies and risk management.",
}

export default function CoursesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-secondary/10 chart-pattern">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Learn Trading the <span className="text-primary">Right Way</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose from comprehensive courses designed for every skill level, from complete beginners to advanced
            traders
          </p>
        </div>
      </section>

      <CoursesSection />

      {/* FAQ Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
            Frequently Asked <span className="text-primary">Questions</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              {
                q: "How long do I have access to the course?",
                a: "You have lifetime access to all course materials, including future updates.",
              },
              {
                q: "Is there a refund policy?",
                a: "Yes, we offer a 30-day money-back guarantee if you're not satisfied.",
              },
              {
                q: "Do you provide live trading sessions?",
                a: "Yes, advanced courses include weekly live trading sessions and analysis.",
              },
              { q: "Can I access courses on mobile?", a: "All courses are optimized for mobile and desktop viewing." },
              {
                q: "What if I have questions during the course?",
                a: "You get access to our community forum and direct support for all queries.",
              },
              {
                q: "Do I need prior trading experience?",
                a: "No! Our beginner course is perfect for complete newcomers to trading.",
              },
            ].map((faq, idx) => (
              <Card key={idx} className="bg-background border-border p-6 space-y-3">
                <h3 className="font-bold text-foreground">{faq.q}</h3>
                <p className="text-muted-foreground text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
