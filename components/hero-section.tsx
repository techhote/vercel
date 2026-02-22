import { Button } from "@/components/ui/button"
import { ArrowRight, Upload } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-1.5 text-sm">
            <span className="font-medium">New:</span>
            <span className="text-muted-foreground">AI-powered PDF optimization</span>
            <ArrowRight className="h-3 w-3" />
          </div>

          <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Transform PDFs into
            <span className="block">shareable websites</span>
          </h1>

          <p className="mt-6 text-pretty text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto">
            Upload your PDF and get a beautiful, fast-loading website in seconds. No coding required. Share with anyone,
            anywhere.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto gap-2">
              <Upload className="h-4 w-4" />
              Upload PDF — It's Free
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
              See Examples
            </Button>
          </div>
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="relative mx-auto max-w-5xl">
            <div className="rounded-xl border border-border bg-card p-2 shadow-2xl">
              <div className="aspect-[16/9] rounded-lg bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="mx-auto w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                    <Upload className="h-8 w-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Drop your PDF here to see the magic</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
