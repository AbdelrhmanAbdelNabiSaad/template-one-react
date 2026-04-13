import {
  faPalette,
  faVectorPolygon,
  faPencil,
} from "@fortawesome/free-solid-svg-icons";
import { faSketch } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import imgServices from '../assets/services.jpg'

function Services() {
  return (
    <>
      <div className="services">
        <div className="container">
          <h2 className="special-heading">Services</h2>
          <p>Don't be busy, be productive</p>
          <div className="services-content">
            <div className="col">
              <div className="srv">
                <FontAwesomeIcon icon={faPalette} />
                <div className="text">
                  <h3>Graphic Design</h3>
                  <p>
                    Graphic design is the process of visual communication and
                    problem-solving using one or more of typography, photography
                    and illustration.
                  </p>
                </div>
              </div>
              <div className="srv">
                <FontAwesomeIcon icon={faSketch} />
                <div className="text">
                  <h3>UI &UX</h3>
                  <p>
                    Process of enhancing user satisfaction with a product by
                    improving the usability, accessibility, and pleasure
                    provided in the interaction.
                  </p>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="srv">
                <FontAwesomeIcon icon={faVectorPolygon} />
                <div className="text">
                  <h3>Web Design</h3>
                  <p>
                    Web design encompasses many different skills and disciplines
                    in the production and maintenance of websites.
                  </p>
                </div>
              </div>
              <div className="srv">
                <FontAwesomeIcon icon={faPencil} />
                <div className="text">
                  <h3>Web Development</h3>
                  <p>
                    {" "}
                    Web development is a broad term for the work involved in
                    developing a web site for the Internet or an intranet.
                  </p>
                </div>
              </div>
                      </div>
                      <div className="col">
                          <div className="image image-column">
                              <img src={imgServices} alt="Image Services" />
                          </div>
                      </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Services;
