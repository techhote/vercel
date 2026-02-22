export function StatsSection() {
  const stats = [
    { value: "50K+", label: "PDFs converted" },
    { value: "99.9%", label: "Uptime" },
    { value: "2.5s", label: "Average load time" },
    { value: "150+", label: "Countries served" },
  ]

  return (
    <section className="border-y border-border bg-muted/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold tracking-tight sm:text-4xl">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
