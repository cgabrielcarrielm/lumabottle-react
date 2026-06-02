export default function HeroSection() {
  return (
    <section className="hero section" id="inicio">
      <div>
        <p className="eyebrow">Hidratacion inteligente</p>
        <h1>Tu agua siempre a la temperatura ideal.</h1>
        <p className="hero-text">
          LumaBottle te ayuda a mantener una rutina saludable con recordatorios
          simples y un diseno resistente para todos los dias.
        </p>
        <a className="button" href="#contacto">Solicitar informacion</a>
      </div>
      <div className="hero-image">
        <img src="/lumabottle-hero.png" alt="Botella inteligente LumaBottle" />
      </div>
    </section>
  );
}
