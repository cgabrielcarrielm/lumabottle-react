const benefits = [
  ["Recordatorios utiles", "Recibe avisos sencillos para beber agua durante el dia."],
  ["Temperatura estable", "Conserva tus bebidas frias o calientes durante mas tiempo."],
  ["Diseno reutilizable", "Reduce botellas desechables con una opcion durable y practica."]
];

export default function BenefitsSection() {
  return (
    <section className="section" id="beneficios">
      <p className="eyebrow">Beneficios</p>
      <h2>Una botella pensada para tu rutina.</h2>
      <div className="benefits-grid">
        {benefits.map(([title, text]) => (
          <article className="benefit-card" key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
