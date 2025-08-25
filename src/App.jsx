import { useEffect, useState } from "react"
import FastTest from "./components/FastTest"
import Header from "./components/Header"
import axios from "axios"
import PizzaCard from "./components/PizzaCard"
import PizzaCart from "./components/PizzaCart"
import PopularPizza from "./components/PopularPizza"
import Events from "./components/Events"
import About from "./components/About"
import Footer from "./components/Footer"

function App() {

  const [pizzas, setPizzas] = useState([])
  const [filter, setFilter] = useState("All")

  useEffect(() => {
    axios.get("https://e2fcd3abc869b581.mokky.dev/pizzas")
    .then(res => setPizzas(res.data))
    .catch(err => console.log(err))
  }, [])

  const filteredPizzas = filter === "All"
  ? pizzas
  : pizzas.filter(p => p.category === filter)

  const filters = ["All", "Meat", "Vegetarian", "Mushroom"]

  return (
    <div className="app">
       <Header />
       <FastTest />
       <h2 className="app-menu">Menu</h2>
       <div className="filters">
        {filters.map(f => (
          <button className="filters-btn" key={f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
       </div> 
       <div className="pizza-list">
        {filteredPizzas.map(pizza => (
          <PizzaCard key={pizza.id} pizza={pizza} />
        ))}
       </div>
      <PopularPizza />
       <PizzaCart />
       <Events />
       <About />
       <Footer />
    </div>
  )
}

export default App