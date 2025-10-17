import style from './style.module.css'
import imageMain from './images/image.png' 
import starImage from './images/Star.svg'
import faceImage from './images/face.png'
import twitterImage from './images/tw.png'
import inImage from './images/in.png'
const About = () => {
	return (
		<section className={style.about_container}>
			<div className={style.header_about}>
				<div className={style.header_text}>
						<p>ABOUT</p>
						<h2>I AM DAMIEN</h2>
				</div>
				<button>Know More →</button>
			</div>
			<div className={style.info_container}>
				<div className={style.info_image}>
					<img src={imageMain} alt="" />
				</div>
				<div className={style.introduction}>
					<div>
						<h3> 
							<img src={starImage} alt="" />
							Introduction
						</h3>
						<p>
							My journey as a photographer has been a lifelong quest to capture the 
							extraordinary in the ordinary, to freeze fleeting moments in time, and 
							to share the world's beauty as I see it. Based in the enchanting landscapes of 
							the USA, I find inspiration in every corner of this diverse and vibrant country. 
							Join me as we embark on a visual odyssey, where each photograph tells a story, 
							and every frame is a piece of my heart.
						</p>
					</div>
					<div className={style.contact_info}>
						<h3> <img src={starImage} alt="" />
						Contact Information</h3>
						<div className={style.contact_wrapper}>
							<div>
								<h4>Email</h4>
								<p>damienbraun@gmail.com</p>
							</div>
							<div>
								<h4>Phone Number</h4>
								<p>+00 000000000</p>
							</div>
						</div>
						<div className={style.social_wrapper}>
							<div className={style.social_icons}>
								<a href="">
									<img src={faceImage } alt="" />
								</a>
								<a href="">
									<img src={twitterImage} alt="" />
								</a>
								<a href="">
									<img src={inImage} alt="" />
								</a>
							</div>
							<div className={style.social_buttons}>
								<button>Let’s Work</button>
								<button>Download CV</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default About