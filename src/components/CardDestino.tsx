import styles from "./CardDestino.module.css";
import Image from "next/image";

/*
    Vai receber os dados de um destino, que vêm da página page.tsx
*/
function CardDestino({ nome, imagem, descricao }: { nome: string; imagem: string; descricao: string }) {

    return (
        <div className={styles.cardDestino}>
            <h2>{nome}</h2>
            {/* Informa ao Next.js a proporção da foto para comprimir o arquivo. */}
            <Image src={imagem} alt={nome} width={600} height={400} />
            <p>{descricao}</p>
        </div>
    )
}

export default CardDestino;