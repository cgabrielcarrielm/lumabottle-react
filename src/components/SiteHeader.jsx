const links = [
  { text: "Inicio", href: "#inicio" },
  { text: "Beneficios", href: "#beneficios" },
  { text: "Contacto", href: "#contacto" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio">LumaBottle React</a>
      <nav className="nav-list" aria-label="Navegacion principal">
        {links.map((link) => (
          <a key={link.href} href={link.href}>{link.text}</a>
        ))}
      </nav>
    </header>
  );
}
