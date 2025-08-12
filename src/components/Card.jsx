//CHILD COMPONENT

function Card({id,title,price, image}) {

  return (
    <div className="card">
      <img src={image} alt=""  className="product-image"/>
      <h3>{title}</h3>
      <p>{price}</p>
    </div>
  );
}

export default Card;
