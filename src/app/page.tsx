import Layout from "@/components/Layout";
import Link from "next/link";
import styles from "./page.module.css";

export default function Home() {
  return (
    <Layout>
      <h1>Sua viagem, do seu jeito. Nós cuidamos de tudo!</h1>
      <h2>Viajar nunca foi tão personalizado!</h2>
      <p className={styles.paragrafo}>Somos uma agência especializada no planejamento de viagens nacionais e internacionais. Aqui, você define o destino, compartilha suas preferências e conta como deseja viver essa experiência. Nossa equipe cuida de toda a organização, desde passagens aéreas e hospedagem até passeios e transfers, criando um roteiro sob medida para seu estilo e orçamento. Sem pacotes engessados, com liberdade para aproveitar cada destino à sua maneira.</p>
      <h3>Onde sua próxima aventura começa?</h3>
      <p>Explore nossos destinos e descubra as possibilidades para sua próxima viagem.</p>
      <Link className={styles.link} href="/destinos">Ver destinos</Link>
    </Layout>
  );
}
