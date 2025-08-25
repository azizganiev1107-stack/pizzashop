    import imgSvg1 from "../img/events/1.svg"
import imgSvg2 from "../img/events/2.svg"
import imgSvg3 from "../img/events/3.svg"
import imgSvg4 from "../img/events/4.svg"
import imgSvg5 from "../img/events/5.svg"
import imgSvg6 from "../img/events/6.svg"
import imgSvg7 from "../img/events/7.svg"
import imgSvg8 from "../img/events/8.svg"
import imgSvg9 from "../img/events/9.svg"
import imgSvg10 from "../img/events/10.svg"

function Events() {
   return (
    <section>
       <div className="events">
         <div className="container events-container">
            <div className="events-top">
                <div className="events-top-content">
                    <div className="one">
                    <img className="events-top-img" src={imgSvg1} alt="events-top" />
                    <h2 className="one-title">HOW WE <br /> COOKING</h2>
                    <button className="one-btn">More</button>
                    </div>
                    <div className="two">
                    <img className="events-top-img" src={imgSvg2} alt="events-top" />
                    <h2 className="two-title">OUR BLOG</h2>
                    <button className="two-btn">More</button>
                    </div>
                    <div className="events-content">
                        <h2 className="events-top-title">Events</h2>
                        <p className="events-top-text">There are regular events in our pizzeria 
                        that will allow you to eat delicious food for a lower price!</p>
                    </div>
                </div>
            </div>
            <div className="events-center">
                <div className="events-center-content">
                   <img className="events-center-img1" src={imgSvg3} alt="events-img" />
                   <img className="events-center-img1" src={imgSvg4} alt="events-img" />
                   <img className="events-center-image" src={imgSvg8} alt="events-img" />
                   <img className="events-center-image1" src={imgSvg9} alt="events-img" />
                   <h2 className="three-title">TWO PIZZA <br /> FOR 1 PRICE</h2>
                   <h2 className="three-title">KITCHEN <br /> TOUR</h2>
                   </div>
                   <button className="three-button">More</button>
                   <button className="four-button">More</button>
            </div>
            <div className="events-bottom">
                <div className="events-bottom-content">
                    <img className="events-bottom-img" src={imgSvg5} alt="" />
                    <img className="events-bottom-img" src={imgSvg6} alt="" />
                    <img className="events-bottom-img" src={imgSvg7} alt="" />
                    <img className="events-bottom-img1" src={imgSvg10} alt="" />
                    <h2 className="bottom-title">FREE COFFEE <br/> FOR 3 PIZZA</h2>
                    <h2 className="bottom-title">OUR <br /> INSTAGRAM</h2>
                    <h2 className="bottom-title">WHERE ARE <br /> YOU CHOOSE <br /> US? </h2>
                </div>
                <button className="bottom1-button">More</button>
                    <button className="bottom2-button">More</button>
                    <button className="bottom3-button">More</button>
                </div>
            </div>
         </div>
    </section>
   )
}

export default Events