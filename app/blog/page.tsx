import Header from "@/components/header"
import BlogSection from "@/components/blog-section"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export const metadata = {
  title: "Trading Blog - Market Insights & Tips",
  description: "Latest trading strategies, market analysis, and tips from Samrat Trader.",
}

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-secondary/10 chart-pattern">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Market Insights & <span className="text-primary">Tips</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest trading strategies, market analysis, and expert insights
          </p>
        </div>
      </section>

      <BlogSection />

      {/* Newsletter Section */}
      <section className="py-20 md:py-32 bg-card/50">
        <div className="max-w-2xl mx-auto px-4 text-center space-y-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Get Weekly <span className="text-primary">Insights</span>
            </h2>
            <p className="text-muted-foreground">
              Subscribe to receive the latest trading analysis, market updates, and exclusive tips directly in your
              inbox
            </p>
          </div>

          <Card className="bg-background border-border p-8 space-y-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email..."
                className="flex-1 px-4 py-3 bg-card border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 whitespace-nowrap">
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">No spam, unsubscribe anytime.</p>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  )
}
