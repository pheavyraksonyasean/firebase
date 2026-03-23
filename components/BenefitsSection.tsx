import { Card } from "@/components/ui/card";

export function BenefitsSection() {
  const benefits = [
    {
      title: "Lightning Fast Development",
      desc: "Build and deploy applications in seconds without managing infrastructure.",
    },
    {
      title: "Globally Scalable",
      desc: "Handle millions of concurrent users effortlessly with automatic scaling.",
    },
    {
      title: "Enterprise Security",
      desc: "Industry-leading security standards and encryption built into the platform.",
    },
    {
      title: "Multi-Platform Support",
      desc: "Develop for web, Android, iOS, and more with unified SDKs.",
    },
    {
      title: "Zero Infrastructure Management",
      desc: "No servers to maintain, no infrastructure to manage, focus on your app.",
    },
    {
      title: "Global Infrastructure",
      desc: "Data centers worldwide ensuring low latency and high availability globally.",
    },
  ];

  return (
    <section
      id="benefits"
      className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-card/40"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
          Why Choose Firebase?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <Card
              key={idx}
              className="border border-border bg-background p-6 hover:border-primary/50 transition"
            >
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {benefit.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
