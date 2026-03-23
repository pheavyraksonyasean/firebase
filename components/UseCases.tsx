import { Card } from "@/components/ui/card";

export function UseCases() {
  const useCases = [
    {
      title: "Real-time Chat Apps",
      desc: "Build messaging applications with instant synchronization and presence detection.",
    },
    {
      title: "Collaborative Tools",
      desc: "Create shared workspaces with real-time updates like collaborative documents.",
    },
    {
      title: "Social Networking",
      desc: "Develop social platforms with user profiles, feeds, and interactions.",
    },
    {
      title: "E-commerce Platforms",
      desc: "Build online stores with inventory management and transaction handling.",
    },
    {
      title: "Mobile Applications",
      desc: "Create cross-platform apps with offline support and automatic sync.",
    },
    {
      title: "IoT & Sensor Data",
      desc: "Collect and process data from connected devices at global scale.",
    },
  ];

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-card/40">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-4 text-center">
          Common Use Cases
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Firebase powers diverse applications across industries
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((useCase, i) => (
            <Card
              key={i}
              className="border border-border bg-background hover:border-primary/50 transition p-6"
            >
              <h3 className="text-lg font-semibold text-primary mb-2">
                {useCase.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {useCase.desc}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
