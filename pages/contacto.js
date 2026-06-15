import Head from "next/head";
import Link from "next/link";

export default function Contacto() {
  return (
    <>
      <Head>
        <title>Contacto y Soporte | NetVerde Fibra</title>
        <meta
          name="description"
          content="Habla con NetVerde para solicitar instalacion, consultar cobertura o recibir soporte tecnico."
        />
        <meta
          property="og:title"
          content="Contacto y Soporte | NetVerde Fibra"
        />
        <meta
          property="og:description"
          content="Contactanos para contratar internet por fibra o resolver incidencias de tu servicio."
        />
        <meta property="og:type" content="website" />
      </Head>

      <section style={styles.card}>
        <h1 style={styles.title}>Contacto</h1>
        <p style={styles.text}>
          Escribenos a soporte@netverde.com o llamanos para consultar planes,
          cobertura e instalacion para hogar o empresa.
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
