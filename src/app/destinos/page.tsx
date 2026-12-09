import Layout from "@/components/Layout";
import CardDestino from "@/components/CardDestino";
import styles from "./page.module.css";

// As imagens ficam em uma pasta public, mas a palavra public não é escrita no caminho.
const lugares = [
    { id: 1, nome: "Aurora Boreal", imagem: "/fotos/aurora-boreal.jpg", descricao: "Luzes verdes no céu estrelado, sobre a neve e as montanhas." },
    { id: 2, nome: "Bangkok", imagem: "/fotos/bangkok.jpg", descricao: "Torres ornamentadas de templos sob um céu azul." },
    { id: 3, nome: "Hollywood", imagem: "/fotos/hollywood.jpg", descricao: "Uma trilha ensolarada de frente para o letreiro de Hollywood." },
    { id: 4, nome: "Monte Fuji", imagem: "/fotos/monte-fuji.jpg", descricao: "Um pagode tradicional e o Monte Fuji nevado ao fundo." },
    { id: 5, nome: "Nova York", imagem: "/fotos/nova-york.jpg", descricao: "Luzes de Natal entre prédios iluminados à noite." },
    { id: 6, nome: "Oia, Grécia", imagem: "/fotos/oia.jpg", descricao: "Fachada branca, porta azul e flores sob um céu limpo." },
    { id: 7, nome: "Paris", imagem: "/fotos/paris.jpg", descricao: "Neve e a Torre Eiffel ao fundo: Paris em pleno inverno." },
    { id: 8, nome: "Aeschiried, Suíça", imagem: "/fotos/suica.jpg", descricao: "Uma casa iluminada na neve, aos pés de um pico alpino." },
    { id: 9, nome: "Turquia", imagem: "/fotos/turquia.jpg", descricao: "Balões coloridos ao amanhecer sobre vales e montanhas." },
    { id: 10, nome: "Vilarejo nas montanhas", imagem: "/fotos/vilarejo-montanhas.jpg", descricao: "Casas na encosta verde, com uma montanha rochosa ao fundo." },
]

export default function Destinos() {
    return (
        <Layout>
            <h1>Destinos</h1>
            <p>Escolha o seu destino e conte conosco para transformar a viagem em realidade. Cuidamos de passagens, hospedagem, traslados e passeios. </p>
            <div className={styles.cardLista}>
                {/* key => serve para o react identificar cada card. */}
                {lugares.map((lugar) => (
                    <CardDestino 
                    key={lugar.id}
                    nome={lugar.nome}
                    descricao={lugar.descricao}
                    imagem={lugar.imagem}
                    />
                ))}
            </div>
        </Layout>
    )
}