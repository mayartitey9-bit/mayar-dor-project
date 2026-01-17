import heroBg from '../assets/hero-bg.jpg';

export function Hero() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroBg})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-serif text-white mb-4 tracking-wide">
          Le Monde de Brillance
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 tracking-wide">
          Le luxe moderne des bijoux en Or et Diamants
        </p>
        <a
          href="#collections"
          className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-500 to-yellow-600 text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-yellow-500/50 transition-all duration-300 transform hover:scale-105"
        >
          Explorer les Collections
        </a>
      </div>
    </section>
  );
}
