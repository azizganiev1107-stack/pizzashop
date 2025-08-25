const PizzaCard = ({ pizza }) => {
    return (
        <div className="pizza-card text-center flex flex-col items-center">
           <img className="pizza-card-image" src={pizza.image} alt={pizza.title} width="200" />
           <h3 className="pizza-card-title text-lg font-semibold">{pizza.title}</h3>
           <p className=" pizza-card-text font-size-14">{pizza.description}</p>
           <p><strong>{pizza.price.toFixed(2)}$</strong></p>
           <button className="pizza-card-btn">Order Now</button>
        </div>
    )
}

export default PizzaCard