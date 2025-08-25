import popularPizza from "../img/popularPizza.svg"

const PopularPizza = () => {
   return (
    <div className="container pizza-container">
        <div className="pizza-img">
            <h2 className="popular-title">MOST POPULAR PIZZA</h2>
            <img className="popular-img" src={popularPizza} alt="" />
        </div>
    </div>
   )
}

export default PopularPizza