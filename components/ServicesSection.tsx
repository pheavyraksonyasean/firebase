export function ServicesSection() {
  const services = [
    {
      title: "Build & Deploy",
      description:
        "Firebase provides a complete development environment. Use Cloud Firestore or Realtime Database for data storage, Cloud Functions for backend logic, Cloud Storage for file management, and Firebase Hosting for deploying your applications. All services integrate seamlessly with your authentication system.",
    },
    {
      title: "Analyze & Improve",
      description:
        "Google Analytics for Firebase provides comprehensive insights into user behavior. Track custom events, user demographics, and app performance. Understand user journeys, identify conversion patterns, and make data-driven decisions to improve your application continuously.",
    },
    {
      title: "Release & Monitor",
      description:
        "Firebase Crashlytics automatically captures crashes and errors in real-time. Performance Monitoring helps you identify performance bottlenecks. Remote Config allows you to change app behavior without publishing new versions. A/B Testing lets you experiment and validate new features before full rollout.",
    },
    {
      title: "Engage Users",
      description:
        "Firebase Cloud Messaging enables push notifications across web and mobile platforms. Dynamic Links help you create smart links that drive traffic. In-App Messaging allows targeted messages within your application. Keep your users engaged with powerful communication tools.",
    },
  ];

  return (
    <section
      id="services"
      className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Firebase Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Complete platform for building modern applications
          </p>
        </div>

        <div className="space-y-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="bg-card border border-border rounded-xl p-8"
            >
              <h3 className="text-2xl font-bold mb-3 text-primary">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
