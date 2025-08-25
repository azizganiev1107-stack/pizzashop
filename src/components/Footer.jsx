import imgFooterSvg from "../img/14.svg"

function Footer() {

    return (
        <section>
           <div className="footer footer-container">
            <div className="left-footer">
              <h2 className="footer-left-title">pizzashop</h2>
              <ul className="footer-ul">
                <li className="footer-li-active">Home</li>
                <li className="footer-li">To Order</li>
                <li className="footer-li">About us</li>
                <li className="footer-li">Events</li>
                <li className="footer-li">Menu</li>
              </ul>
              <ul className="footer-ul">
                <li className="footer-li-active">Events</li>
                <li className="footer-li">3 Pizza 1 Free Coffee</li>
                <li className="footer-li">2 Pizza for 1 Price</li>
                <li className="footer-li">Kitchen Tour</li>
              </ul>
              <ul className="footer-ul">
                <li className="footer-li-active">Menu</li>
                <li className="footer-li">Show All</li>
                <li className="footer-li">Seaproducts</li>
                <li className="footer-li">Vegan</li>
                <li className="footer-li">Meat</li>
              </ul>
              <ul className="footer-ul">
                <li className="footer-li-active">About Us</li>
                <li className="footer-li">Our History</li>
                <li className="footer-li">Why We?</li>
              </ul>
            </div>
            <div className="bottom-footer">
            <p className="footer-left-number">+7 (937) 333-55-33</p>
            </div>
            <img className="footer-img" src={imgFooterSvg} alt="" />
           </div>
        </section>
    )
}

export default Footer