interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
}

export default function PageHero({ 
  title, 
  subtitle, 
  backgroundImage = "https://images.unsplash.com/photo-1503387762-592dee58c160?q=80&w=2070&auto=format&fit=crop" 
}: PageHeroProps) {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-primary text-white overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }} />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xl md:text-2xl text-text-light/80 max-w-3xl font-light">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
