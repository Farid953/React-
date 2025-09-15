
const Card = ({imageSrc, title, description, price}) => {
    return (
        <div id="card">
            <img src={imageSrc} />
            <h1>{title}</h1>
            <p>{description}</p>
            <i>{price} $</i>
        </div>
    )
}


export default Card