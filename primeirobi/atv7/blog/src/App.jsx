import { useMemo } from "react";

// Header
function Header({ title }) {
  return (
    <header className="w-full" style={{ borderBottom: "1px solid #e5e7eb", background: "#fff" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px" }}>
        <h1 style={{ fontSize: 32, fontWeight: 800 }}>{title}</h1>
      </div>
    </header>
  );
}

// Navigation
function Navigation({ links }) {
  return (
    <nav style={{ borderBottom: "1px solid #f1f5f9", background: "#fff" }}>
      <div
        style={{
          maxWidth: 960,
          margin: "0 auto",
          padding: "12px 16px",
          display: "flex",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{ padding: "6px 10px", borderRadius: 999, textDecoration: "none", color: "#111" }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

// Article
function Article({ title, author, date, content }) {
  return (
    <article style={{ maxWidth: "100%" }}>
      <h2 style={{ fontSize: 28, marginBottom: 8 }}>{title}</h2>
      <p style={{ fontSize: 14, color: "#6b7280", marginTop: 0 }}>
        Por <span style={{ fontWeight: 600, color: "#374151" }}>{author}</span> · {date}
      </p>
      <div style={{ marginTop: 16, lineHeight: 1.6 }}>{content}</div>
    </article>
  );
}

// Sidebar
function Sidebar({ related }) {
  return (
    <aside>
      <h3 style={{ fontSize: 16, fontWeight: 600 }}>Posts relacionados</h3>
      <ul style={{ listStyle: "none", padding: 0, marginTop: 12 }}>
        {related.map((p) => (
          <li key={p.href} style={{ marginBottom: 12 }}>
            <a href={p.href} style={{ fontWeight: 600, color: "#111", textDecoration: "none" }}>
              {p.title}
            </a>
            <div style={{ color: "#6b7280", fontSize: 14 }}>{p.excerpt}</div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

// Footer
function Footer({ copyright }) {
  return (
    <footer style={{ marginTop: 48, borderTop: "1px solid #e5e7eb" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "24px 16px", fontSize: 14, color: "#6b7280" }}>
        {copyright}
      </div>
    </footer>
  );
}

export default function App() {
  // dados do post ficam aqui no App e descem por props
  const post = useMemo(
    () => ({
      title: "Como refatorar um layout clássico de blog para React",
      author: "Robson de Lima",
      date: new Date().toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" }),
      content: (
        <>
          <p>
            Quebramos o layout clássico em componentes React reutilizáveis e passamos dados via <em>props</em>. O{" "}
            <code>&lt;App&gt;</code> guarda as informações e injeta no <code>&lt;Article&gt;</code>.
          </p>
          <p>Resultado: separação de responsabilidades, legibilidade e reaproveitamento — tradição com visão.</p>
        </>
      ),
    }),
    []
  );

  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#posts", label: "Posts" },
    { href: "#sobre", label: "Sobre" },
    { href: "#contato", label: "Contato" },
  ];

  const related = [
    { href: "#post-1", title: "Componentização sem drama", excerpt: "Quebre páginas grandes em peças pequenas." },
    { href: "#post-2", title: "Props: dados sob controle", excerpt: "Passe dados entre componentes com clareza." },
    { href: "#post-3", title: "Estilos responsivos", excerpt: "Mantenha o visual redondo com utilitários." },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8fafc", color: "#0f172a" }}>
      <Header title="Meu Blog Clássico • versão React" />
      <Navigation links={links} />

      <main
        style={{
          maxWidth: 960,
          margin: "32px auto 0",
          padding: "0 16px",
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 24,
        }}
      >
        <section>
          <Article title={post.title} author={post.author} date={post.date} content={post.content} />
        </section>
        <section>
          <Sidebar related={related} />
        </section>
      </main>

      <Footer copyright={`© ${new Date().getFullYear()} — Todos os direitos reservados.`} />
    </div>
  );
}
