import styles from "./Layout.module.css";
import Link from "next/link";
/* 
    O que ele é => a função será o molde que as páginas vão seguir.
    Para que serve => será o modelo que terá em cabeçalho, conteúdo e rodapé de todas as páginas.
*/
function Layout({ children }: { children: React.ReactNode }) {

    return (
        <div className={styles.pagina}>
            {/* Menu de navegação */}
            <header className={styles.cabecalho}>
                <Link href="/">Início</Link>
                <Link href="/destinos">Destinos</Link>
            </header>
            {/* Conteúdo que cada página coloca dentro do Layout */}
            <main className={styles.conteudo}>{children}</main>
            {/* Rodapé */}
            <footer className={styles.rodape}>
                <p> Rota Livre Viagens</p>
                <p className={styles.paragrafo}>Contato:</p>
                    <a href="mailto:contato@example.com">✉️ Escreva para nós</a>
                    <a href="tel:+55000000000">📞 Ligue para nós</a>
                    <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">📷 Siga-nos no Instagram</a>
            </footer>
        </div>
    )
}

export default Layout;