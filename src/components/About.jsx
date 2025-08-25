import imgAboutSvg from "../img/11.svg"
import imgCenterSvg from "../img/12.svg"
import imgPizzaSvg from "../img/13.svg"
import imgPizza2Svg from "../img/right-icon.svg"
import imgPizza3Svg from "../img/bottom-icon.svg"

function About() {

    return (
        <section>
            <div className="about">
                <div className="container about-container">
                    <div className="left-about">
                      <div className="about-content">
                        <h2 className="about-title">
                            About us
                        </h2>
                        <p className="about-text">In just a couple of years, we have opened 6 outlets
                           <br /> in different cities: Kazan, Chelyabinsk,
                            Ufa, Samara, Izhevsk, and in the future we plan
                            to develop the network in other major cities of Russia.</p>
                        <img className="about-img" src={imgAboutSvg} alt="" />
                        <p className="about-text-1">The kitchen of each point 
                            is at least: 400-500 <br /> sq. m. meters,
                            hundreds of employees, smoothly performing
                            work in order to receive / prepare / form /
                            deliver customer orders on time.</p>
                      </div>
                    </div>
                    <div className="center-about">
                        <img className="center-img" src={imgCenterSvg} alt="" />
                    </div>
                    <div className="right-about">
                        <div className="right-image">
                            <img className="right-about-img" src={imgPizzaSvg} alt="" />
                            <img className="right-about-image" src={imgPizza2Svg} alt="" />
                            <img className="right-about-image1" src={imgPizza3Svg} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About