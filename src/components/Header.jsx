import marketSvg from "../img/market.svg"

function Header() {
  return (
    <header className="header">
       <div className="container header-container">
        <div className="header-left">
          <span className="header-span">pizzashop</span>
        </div>
        <div className="header-top">
          <span className="header-link-span" href="#">Home</span>
          <a className="header-link" href="#">Menu</a>
          <a className="header-link" href="#">Events</a>
          <a className="header-link" href="#">About us</a>
        </div> 
        <div className="header-left">
           <button className="header-button">
              Log in
           </button>
           <div className="header-icon">
             <img className="header-img" src={marketSvg} alt="market" />
           </div>
        </div>
       </div>
    </header>
  )
}

export default Header