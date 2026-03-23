export function GettingStarted() {
  const steps = [
    {
      number: "1",
      title: "Create a Firebase Project",
      desc: "Sign up for a free account at firebase.google.com and create your first project in moments.",
    },
    {
      number: "2",
      title: "Set Up Your Application",
      desc: "Install Firebase SDK for your platform (Web, iOS, Android, Unity) and initialize it with simple configuration.",
    },
    {
      number: "3",
      title: "Build Your Features",
      desc: "Use Firestore, Realtime Database, Authentication, and other services to build your application features.",
    },
    {
      number: "4",
      title: "Deploy & Monitor",
      desc: "Deploy to Firebase Hosting and monitor your application with Crashlytics and Performance Monitoring tools.",
    },
  ];

  return (
    <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32">
      <div className="max-w-4xl mx-auto">
        <div className="bg-card border border-border rounded-xl p-8 space-y-6">
          <h2 className="text-3xl font-bold text-foreground">
            Getting Started with Firebase
          </h2>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={idx} className="flex gap-4">
                <span className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0 font-semibold">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-semibold text-lg text-foreground">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
