import leftSvg from "../img/left.svg"
import leftImgSvg from "../img/leftImg.svg"
import leftIconSvg from "../img/leftIcon.svg"
import pizzaSvg from "../img/pizza-img.svg"
import rightIconSvg from "../img/right-icon.svg"
import bottomIconSvg from "../img/bottom-icon.svg"

function FastTest() {

    return (
        <section className="fast-test">
           <div className="container fast-test-container">
            <div className="fast-test-content">
                <div className="fast-test-left-content">
                <h2 className="fast-test-title">The Fastest<br />Pizza Delivery</h2>
                <p className="fast-test-text">We will deliver juicy pizza for your
                family in 30<br />minutes, if the courier is late -  
                <span className="fast-test-span"> pizza is free!</span></p>
                <p className="img-text">Cooking process:</p>
                <div className="left-img-content">
                <img className="fast-test-img" src={leftSvg} alt="" />
                <img className="fast-test-img-play" src={leftImgSvg} alt="" />
                <img className="fast-test-img-icon" src={leftIconSvg} alt="" />
                </div>
                <div className="btn-content">
                <button className="fast-test-left-btn">To order</button>
                <button className="fast-test-right-btn">Pizza-Menu</button>
                </div>
                </div>
                <div className="fast-test-right-content">
                    <div className="right-img">
                        <img className="fast-test-image" src={pizzaSvg} alt="" />
                        <img className="fast-test-right-img" src={rightIconSvg} alt="" />
                        <img className="fast-test-right-image" src={bottomIconSvg} alt="" />
                    </div>
                </div>
            </div>
           </div>
        </section>
    )
}

export default FastTest