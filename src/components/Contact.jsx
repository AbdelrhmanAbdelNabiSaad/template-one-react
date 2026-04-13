import { faYoutube, faFacebook, faTwitter } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";


function Contact() {
    return ( 
        <>
            <div className="contact">
                <div className="container">
                    <h2 className="special-heading">Contact</h2>
                    <p>We are born to create</p>
                    <div className="info">
                        <p className="label">Feel free to drop us a line at:</p>
                        <a href="mailto:leonagency@mail.com?subject=Contact" className="link">leonagency@mail.com</a>
                        <div className="social">
                            Find Us On Social Networks
                            <FontAwesomeIcon icon={faYoutube} />
                            <FontAwesomeIcon icon={faFacebook} />
                            <FontAwesomeIcon icon={faTwitter} />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Contact;