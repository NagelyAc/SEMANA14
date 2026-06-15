import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

function MyApp({ Component, pageProps }) {
  return (
    <main
      className={inter.className}
      style={{
        minHeight: "100vh",
        margin: 0,
        padding: "24px",
        backgroundColor: "#edf8ef",
      }}
    >
      <Component {...pageProps} />
    </main>
  );
}

export default MyApp;
