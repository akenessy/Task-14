import style from './style.module.css'
import iconLeft from '../portfolio/images/arrow-prev-small-svgrepo-com.svg'
import iconRight from '../portfolio/images/arrow-next-small-svgrepo-com.svg'
import faceImage from '../about/images/face.png'
import twitterImage from '../about/images/tw.png'
import inImage from '../about/images/in.png'
import React, {useState} from 'react'
import Data from './Data'
interface ReviewItemProps {
	name: string;
    location: string;
    starCount: number;
    description: string;
}

const ReviewItem: React.FC<ReviewItemProps> = ({ name, location, starCount, description }) => {
	return (
		<div className={style.main_items}>
			<div className={style.items_info}>
				<div className={style.info_username}>
					<p>{name}</p>
					<p>{location}</p>
				</div>
				<div className={style.info_usersocial}>
					<div className={style.social_icons}>
						<a href="#">
							<img src={faceImage} alt="Facebook" />
						</a>
						<a href="#">
							<img src={twitterImage} alt="Twitter" />
						</a>
						<a href="#">
							<img src={inImage} alt="LinkedIn" />
						</a>
					</div>
				</div>
			</div>
			<div className={style.items_reviews}>
						{/* Звезды оценки */}
				<div className={style.stars}>
					{[...Array(starCount)].map((_, index) => (
						<span key={index} className={style.star}>★</span>
					))}
				</div>
			</div>
			<div className={style.items_description}>
				<p>
					{description}
				</p>
			</div>
		</div>
	)
}
    
const Testmonials:React.FC = () => {
const [currentIndex, setCurrentIndex] = useState(0);
	const reviews = Data;
	const nextSlide = () => {
		setCurrentIndex((prevIndex) => (prevIndex === 0 ? reviews.length - 3 : prevIndex - 1));
	}
	const prevSlide = () => {
		setCurrentIndex((prevIndex) => (prevIndex >= reviews.length - 3 ? 0 : prevIndex + 1));
	}
	return (
		<section className={style.testmonials_container}>
			<div className={style.testmonials_header}>
				<div className={style.header_text}>
					<p>Testimonials</p>
					<h2>What My Clients Say</h2>
					<h3>Total Reviews</h3>
					<p className={style.reviews_count}>{reviews.length}</p>
				</div>
				<div className={style.header_buttons}>
					<div>
						<button onClick={nextSlide}>
							<img src={iconLeft} alt="" />
						</button>
						<button onClick={prevSlide}>
							<img src={iconRight} alt="" />
						</button>
					</div>
					<button>View All Testmonials →</button>
				</div>
			</div>
			<div className={style.testmonials_main}>
				<div className={style.slider_container}>
					{reviews.map((item, index)=> (
						<div
							key = {index}
							className={`${style.slide} ${index === currentIndex ? style.active: ""}`}
							style={{
								transform: `translateX(-${currentIndex * (107.166)}%)`,
								transition: "transform 0.5s ease-in-out",
							}}
						>
							<ReviewItem 
							key={index} 
							name={item.name}
							location={item.location}
							starCount = {item.starCount}
							description = {item.description}
							/>
						</div>
					))}
				</div>
				{/* {reviews.map((item, index) =>(
					
				))} */}
			</div>
		</section>
	)
}

export default Testmonials;