import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Head>
        <title>NetVerde Fibra | Internet Hogar y Empresa</title>
        <meta
          name="description"
          content="Internet por fibra optica para hogar y empresa con planes estables, instalacion rapida y soporte local."
        />
        <meta
          property="og:title"
          content="NetVerde Fibra | Internet Hogar y Empresa"
        />
        <meta
          property="og:description"
          content="Conoce nuestros planes de internet, cobertura y soporte tecnico para hogares y negocios."
        />
        <meta property="og:type" content="website" />
      </Head>

      <section style={styles.hero}>
        <span style={styles.badge}>Fibra optica</span>
        <h1 style={styles.title}>Internet confiable para tu casa o negocio.</h1>
        <p style={styles.text}>
          En NetVerde ofrecemos planes de alta velocidad, instalacion rapida y
          soporte cercano para mantenerte siempre conectado.
        </p>
        <nav style={styles.nav}>
          <Link href="/blog" style={styles.link}>
            Blog
          </Link>
          <Link href="/contacto" style={styles.link}>
            Contacto
          </Link>
        </nav>
      </section>
    </>
  );
}

const styles = {
  hero: {
    maxWidth: "760px",
    margin: "40px auto",
    padding: "32px",
    borderRadius: "18px",
    backgroundColor: "#ffffff",
    border: "1px solid #cfe9d5",
    boxShadow: "0 10px 30px rgba(18, 94, 44, 0.08)",
  },
  badge: {
    display: "inline-block",
    padding: "6px 12px",
    borderRadius: "999px",
    backgroundColor: "#dff5e5",
    color: "#1f6b37",
    fontSize: "14px",
    fontWeight: "600",
  },
  title: {
    marginTop: "18px",
    marginBottom: "14px",
    color: "#123524",
    fontSize: "38px",
    lineHeight: "1.15",
  },
  text: {
    margin: 0,
    color: "#355b44",
    fontSize: "18px",
    lineHeight: "1.7",
  },
  nav: {
    display: "flex",
    gap: "16px",
    marginTop: "24px",
  },
  link: {
    color: "#1f6b37",
    fontWeight: "600",
    textDecoration: "none",
  },
};
