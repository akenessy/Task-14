import style from './style.module.css'
import iconLeft from './images/arrow-prev-small-svgrepo-com.svg'
import iconRight from './images/arrow-next-small-svgrepo-com.svg'
import backgroundImage from './images/backimg.png'
import eventIcon from '../home/images/Button.svg'
import star from './images/star.svg'

const Services = () => {
	return (
		<section className={style.services_container}>
			<div className={style.services_header}>
				<div className={style.header_text}>
					<p>SERVICES</p>
					<h2>MY PHOTOGRAPHY SERVICES</h2>
				</div>
				<div className={style.header_buttons}>
					<div>
						<button>
							<img src={iconLeft} alt="" />
						</button>
						<button>
							<img src={iconRight} alt="" />
						</button>
					</div>
					<button>View All Services →</button>
				</div>
			</div>
			<div className={style.services_main}>
				<div className={style.main_text}>
					<div className={style.service_events}>
						<h3> EVENTS <a href="#"><img src={eventIcon} alt="" /></a></h3>
						<p>
							Our event photography service is dedicated to capturing the magic of your special occasions. 
							Whether it's a wedding, corporate event, or milestone celebration, we're there to document every heartfelt moment. 
							We blend into the background, ensuring natural and candid shots that reflect the emotions of the day.
						</p>
					</div>
					<div className={style.service_highlight}>
						<p>Sevice Highlights</p>
						<ul>
							<li>
								<img src={star} alt="" />Coverage for weddings, parties, corporate functions, and more.
							</li>
							<li>
								<img src={star} alt="" />Skilled photographers who know how to seize the moment.
							</li>
							<li>
								<img src={star} alt="" />A mix of candid and posed shots for a comprehensive story.
							</li>
							<li>
								<img src={star} alt="" />Quick turnaround for you to relive the day's highlights.
							</li>
						</ul>
					</div>
				</div>
				<div className={style.image_container}>
					<img src={backgroundImage} alt="" />
				</div>
			</div>
		</section>
	)
}

export default Services;