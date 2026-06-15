import Head from "next/head";
import Link from "next/link";

export default function Blog() {
  return (
    <>
      <Head>
        <title>Blog de Conectividad | NetVerde Fibra</title>
        <meta
          name="description"
          content="Consejos utiles para mejorar tu señal WiFi, elegir un buen plan de internet y cuidar tu red."
        />
        <meta
          property="og:title"
          content="Blog de Conectividad | NetVerde Fibra"
        />
        <meta
          property="og:description"
          content="Aprende recomendaciones practicas sobre velocidad, routers y estabilidad de tu conexion."
        />
        <meta property="og:type" content="article" />
      </Head>

      <section style={styles.card}>
        <h1 style={styles.title}>Blog</h1>
        <p style={styles.text}>
          Aqui compartimos recomendaciones sobre WiFi, cobertura, velocidad y
          buenas practicas para aprovechar mejor tu servicio de internet.
        </p>
        <Link href="/" style={styles.link}>
          Volver al inicio
        </Link>
      </section>
    </>
  );
}

const styles = {
  card: {
    maxWidth: "760px",
    margin: "40px auto",
    padding: "32px",
    borderRadius: "18px",
    backgroundColor: "#ffffff",
    border: "1px solid #cfe9d5",
    boxShadow: "0 10px 30px rgba(18, 94, 44, 0.08)",
  },
  title: {
    marginTop: 0,
    color: "#123524",
    fontSize: "34px",
  },
  text: {
    color: "#355b44",
    fontSize: "17px",
    lineHeight: "1.7",
  },
  link: {
    color: "#1f6b37",
    fontWeight: "600",
    textDecoration: "none",
  },
};
