import { Upload, Wand2, Share } from "lucide-react"

export function HowItWorksSection() {
  const steps = [
    {
      icon: Upload,
      step: "01",
      title: "Upload your PDF",
      description: "Drag and drop or click to upload. We support PDFs up to 100MB.",
    },
    {
      icon: Wand2,
      step: "02",
      title: "Customize",
      description: "Choose your design, add your brand colors, and configure settings.",
    },
    {
      icon: Share,
      step: "03",
      title: "Share",
      description: "Get your unique link and share it with anyone, anywhere.",
    },
  ]

  return (
    <section id="how-it-works" className="bg-muted/50 py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">How it works</h2>
          <p className="mt-4 text-lg text-muted-foreground">Three simple steps to transform your PDF into a website.</p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-1/2 hidden h-0.5 w-full bg-border md:block" />
              )}
              <div className="relative mx-auto flex h-24 w-24 items-center justify-center rounded-full border-2 border-border bg-background">
                <step.icon className="h-10 w-10 text-primary" />
                <span className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {step.step}
                </span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{step.title}</h3>
              <p className="mt-2 text-muted-foreground">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
