import './index.css'
// Write your code here.

const CardItem = props => {
  const {cardDetails} = props
  const {title, description, imgUrl, className} = cardDetails
  return (
    <li className={`list-item ${className}`}>
      <h1 className="heading">{title}</h1>
      <p className="description">{description}</p>
      <div className="image-card">
        <img src={imgUrl} alt={title} className="image" />
      </div>
    </li>
  )
}

export default CardItem
