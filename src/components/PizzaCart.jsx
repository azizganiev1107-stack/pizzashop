import axios from "axios";
import { useEffect, useState } from "react";

const PizzaCart = () => {

    const [items, setItems] = useState([])

    useEffect(() => {
        axios.get("https://e2fcd3abc869b581.mokky.dev/items")
        .then((res) => {
        setItems(res.data)
        })
    }, [])
    
    return (
        <div className="pizza-cart from-orange-900 to-black text-white p-6 font-sans">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 margin-top-20">
          {items.map((item) => (
            <div key={item.id} className="rounded-xl p-4 text-center shadow-lg">
                <img src={item.image}
                alt={item.name}
                className="pizza-cart-img mx-auto mb-4 rounded-full w-200 h-46" />
                <h2 className="pizza-cart-title text-xl font-semibold">{item.name}</h2>
                <p className="pizza-cart-text">{item.description}</p>
             <p className="pizza-cart-price text-lg mb-2">${item.price.toFixed(2)}</p>
            <button className="pizza-cart-btn bg-orange-500 text-white">
              Order Now
            </button>
            </div>
          ))}
        </div>
        </div>
    )
}

export default PizzaCart