import { Card } from "@/components/ui/card";
import { Lock, Database, Globe, Server, Zap, Shield, Code } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: Lock,
      title: "Authentication",
      desc: "Secure login & sign up with multiple providers",
    },
    {
      icon: Database,
      title: "Firestore Database",
      desc: "Real-time NoSQL cloud database",
    },
    { icon: Globe, title: "Hosting", desc: "Fast & secure global web hosting" },
    {
      icon: Server,
      title: "Cloud Functions",
      desc: "Serverless backend logic execution",
    },
    {
      icon: Zap,
      title: "Real-time Sync",
      desc: "Instant data synchronization",
    },
    {
      icon: Shield,
      title: "Security Rules",
      desc: "Fine-grained access control",
    },
    { icon: Code, title: "SDKs", desc: "Web, iOS, Android support" },
    {
      icon: Zap,
      title: "Analytics",
      desc: "Built-in usage tracking & insights",
    },
  ];

  return (
    <section
      id="features"
      className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 bg-card/40"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Core Features
          </h2>
          <p className="text-lg text-muted-foreground">
            Everything you need to build modern applications
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <Card
              key={idx}
              className="p-6 transition-all duration-300 border border-border hover:border-primary/50 group bg-background hover:bg-card/80"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-primary/20 transition">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
