
import { instrumentosData } from "../data/instrumentosData"
import "../components/instrumentoCard.css"


export default function InstrumentoCard({instrumento}) {
    return (
        <div id="containerPrincipal">
            <h2>{instrumento.nome}</h2>
            <img src={instrumento.imagem} alt="" />
        </div>
    )
}

