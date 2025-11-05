import Header from "@/components/header"
import ContactSection from "@/components/contact-section"
import Footer from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"

export const metadata = {
  title: "Contact Samrat Trader - Get in Touch",
  description: "Contact us for trading consultations, course inquiries, or collaboration opportunities.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 to-secondary/10 chart-pattern">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Let's <span className="text-primary">Connect</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions? Want to learn more about our courses? Reach out and we'll get back to you as soon as
            possible.
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 md:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { icon: Mail, title: "Email", info: "hello@samrattrader.com", desc: "Response within 24 hours" },
              { icon: Phone, title: "Phone", info: "+91 8765 432 100", desc: "Available 9 AM - 6 PM IST" },
              { icon: MapPin, title: "Location", info: "India", desc: "Remote support available globally" },
            ].map((contact, idx) => {
              const Icon = contact.icon
              return (
                <Card
                  key={idx}
                  className="bg-card border-border p-8 space-y-4 text-center hover:border-primary/50 transition-all"
                >
                  <div className="flex justify-center">
                    <Icon className="text-primary" size={32} />
                  </div>
                  <h3 className="font-bold text-foreground text-lg">{contact.title}</h3>
                  <p className="font-semibold text-primary">{contact.info}</p>
                  <p className="text-sm text-muted-foreground">{contact.desc}</p>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <ContactSection />

      <Footer />
    </main>
  )
}
