import { Globe, Zap, Lock, Palette, BarChart3, Share2 } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Your PDF converts in seconds and loads instantly for viewers worldwide.",
    },
    {
      icon: Globe,
      title: "Custom Domains",
      description: "Use your own domain or get a free subdomain on imakepdfsite.com.",
    },
    {
      icon: Lock,
      title: "Password Protection",
      description: "Keep your content secure with optional password protection.",
    },
    {
      icon: Palette,
      title: "Customizable Design",
      description: "Choose colors, fonts, and layouts that match your brand.",
    },
    {
      icon: BarChart3,
      title: "Analytics",
      description: "Track views, downloads, and engagement with built-in analytics.",
    },
    {
      icon: Share2,
      title: "Easy Sharing",
      description: "Share via link, embed on websites, or generate QR codes.",
    },
  ]

  return (
    <section id="features" className="py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Everything you need to share PDFs</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Powerful features that make your PDFs look professional and load fast.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-colors hover:bg-muted/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
              <p className="mt-2 text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
