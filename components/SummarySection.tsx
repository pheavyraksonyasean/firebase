export function SummarySection() {
  const stats = [
    { number: "1M+", label: "Active Developers" },
    { number: "99.95%", label: "Uptime SLA" },
    { number: "200+", label: "Countries Supported" },
  ];

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-gradient-to-r from-primary/10 to-secondary/10 border-t border-border">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8 space-y-6">
          <h2 className="text-3xl font-bold text-foreground">
            Firebase: Your Complete Backend Solution
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Firebase is Google's comprehensive platform for building, improving,
            and scaling applications without managing infrastructure. Whether
            you're launching a startup MVP or scaling an enterprise application,
            Firebase provides all the tools needed for success.
          </p>
          <div className="grid md:grid-cols-3 gap-4 pt-4">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <p className="text-2xl font-bold text-primary">{stat.number}</p>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
