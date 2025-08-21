import Head from "next/head";
import styles from "@/styles/Home.module.css";
import topo from "@/components/topo";
import Capa from "@/components/capa";
import Produtos from "@/produtos";

export default function Home() {
  return (
    <>
      <Head>
        <title>imperium</title>
        <meta name="description" content="loja de perfume " />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
 <produto />
        <topo />

  <section>
    <Capa />
  </section>
     
  <section>
  <Produtos />
  </section>

    </>
  );
}
