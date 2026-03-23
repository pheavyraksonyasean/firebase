import { Card } from "@/components/ui/card";

export function PricingSection() {
  const sparkFeatures = [
    "5 GB Cloud Storage",
    "1 GB Realtime Database",
    "Authentication included",
    "50K Cloud Functions invocations/day",
    "10 GB/month Hosting bandwidth",
    "Google Analytics included",
  ];

  const blazeFeatures = [
    "All Spark features included",
    "Unlimited Cloud Storage",
    "Unlimited Realtime Database",
    "Unlimited Cloud Functions invocations",
    "Unlimited Hosting bandwidth",
    "Advanced security rules & priority support",
  ];

  return (
    <section
      id="pricing"
      className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl font-bold text-foreground mb-4 text-center">
          Firebase Pricing Plans
        </h2>
        <p className="text-lg text-muted-foreground text-center mb-12">
          Flexible pricing that scales with your needs
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border border-border bg-background p-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Spark Plan
            </h3>
            <p className="text-secondary text-lg font-semibold mb-6">
              Free Forever
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              Perfect for getting started and building prototypes.
            </p>
            <div className="space-y-3">
              {sparkFeatures.map((feature, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="border border-secondary bg-gradient-to-br from-card to-background p-8">
            <h3 className="text-2xl font-bold text-foreground mb-2">
              Blaze Plan
            </h3>
            <p className="text-secondary text-lg font-semibold mb-6">
              Pay as you grow
            </p>
            <p className="text-muted-foreground text-sm mb-6">
              Recommended for production applications and scaling businesses.
            </p>
            <div className="space-y-3">
              {blazeFeatures.map((feature, i) => (
                <div key={i} className="flex gap-3">
                  <span className="text-secondary">✓</span>
                  <span className="text-foreground text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
