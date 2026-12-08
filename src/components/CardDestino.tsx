import styles from "./CardDestino.module.css";
import Image from "next/image";

function CardDestino({ nome, imagem, descricao }: { nome: string; imagem: string ;descricao: string }) {
    
    return (
        <div className={styles.cardDestino}>
            <h2>{nome}</h2>
            <Image src={imagem} alt={nome} width={600} height={400}/>
            <p>{descricao}</p>
        </div>
    )
}

export default CardDestino;