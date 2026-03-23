export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary via-blue-400 to-blue-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">FB</span>
          </div>
          <span className="text-xl font-bold text-foreground">Firebase</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className="text-muted-foreground hover:text-foreground transition"
          >
            Features
          </a>
          <a
            href="#services"
            className="text-muted-foreground hover:text-foreground transition"
          >
            Services
          </a>
          <a
            href="#benefits"
            className="text-muted-foreground hover:text-foreground transition"
          >
            Benefits
          </a>
          <a
            href="#pricing"
            className="text-muted-foreground hover:text-foreground transition"
          >
            Pricing
          </a>
        </div>
      </div>
    </nav>
  );
}
