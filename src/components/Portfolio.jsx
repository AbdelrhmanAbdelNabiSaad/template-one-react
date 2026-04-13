import imgPortfolioOne from '../assets/portfolio-1.jpg'
import imgPortfolioTwo from '../assets/portfolio-2.jpg'
import imgPortfolioThree from '../assets/portfolio-3.jpg'


function Portfolio() {
    return (
        <>
            <div className="portfolio">
                <div className="container">
                    <h2 className="special-heading">Portfolio</h2>
                    <p>If you do it right, it will last forever.</p>
                    <div className="portfolio-content">
                        <div className="card">
                            <img src={imgPortfolioOne} alt="" />
                            <div className="info">
                                <h3>Project Here</h3>
                                <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
                            </div>
                        </div>
                        <div className="card">
                            <img src={imgPortfolioTwo} alt="" />
                            <div className="info">
                                <h3>Project Here</h3>
                                <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
                            </div>
                        </div>
                        <div className="card">
                            <img src={imgPortfolioThree} alt="" />
                            <div className="info">
                                <h3>Project Here</h3>
                                <p>My creative ability is very difficult to measure because it can manifest in so many surprising and.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Portfolio;


