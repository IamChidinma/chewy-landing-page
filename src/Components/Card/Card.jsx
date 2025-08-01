import "./Card.css"
const Card = ({src, text}) => {
    return (
        <div className="Card">
            <img src={src} className="CardImg"/>
            <p className="p">{text}</p>
        </div>
    )
}
export default Card;