import style from './style.module.css'
import design from '../images/designe.png'
const PortfolioMain = () => {
	return(
		<section className={style.portfolio_container}>
			<div className={style.portfolio_innerContainer}>
				<div className={style.header_about}>
					<div className={style.header_text}>
							<p>Portfolio</p>
							<h2>Visual Poetry in Pixels</h2>
							<span>
								Step into a visual journey that encapsulates the essence of my lens. 
								Each photograph in this portfolio is a narrative, a frozen moment in time, 
								and a testament to the artistry and passion poured into every frame. 
								Explore the diverse tapestry of stories I've had the privilege to capture and witness the world through my lens.
							</span>
					</div>
				</div>
			
				<div className={style.for_design}>
					<img src={design} />
					<p>Scroll Down To See My Journey</p>
				</div>
			</div>
		</section>
	)
}
export default PortfolioMain