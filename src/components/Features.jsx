import { faMagic, faGem, faGlobeAsia } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";



function Features() {
    return (
        <>
            <div className="features">
                <div className="container">
                    <div className="feat">
                        <FontAwesomeIcon icon={faMagic} />
                        <h3>Tell Us Your Idea</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
                    </div>
                    <div className="feat">
                        <FontAwesomeIcon icon={faGem} />
                        <h3>We Will Do All The Work</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
                    </div>
                    <div className="feat">
                        <FontAwesomeIcon icon={faGlobeAsia} />
                        <h3>Your Product is Worldwide</h3>
                        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut lab</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Features;