import style from './style.module.css'
import Animation from '../animation/AnimationLine'
import bigImage from './image/Container.svg'
import symbol from './image/symbol.svg'
import button from './image/button.svg'
import faceImage from '../main/about/images/face.png'
import twitterImage from '../main/about/images/tw.png'
import inImage from '../main/about/images/in.png'
const Footer = () => {
	return (
		<footer className={style.footer_container}>
			<div className={style.image_container}>
				<img src={bigImage} alt="" />
			</div>
			<Animation/>
			<div className={style.footer_main_container}>
				<img className={style.first_child} src={symbol} alt="" />
				<div className={style.main_content}>
					<div className={style.lets_work}>
						<p>A more meaningful home for photography</p>
						<div>
							<p>Let’s
								<img src={button} alt="" />
							</p>
							<span>Work Together</span>
						</div>
					</div>
					<div className={style.content_navigation}>
						<div className={style.navigation_item}>
							<h4>Home</h4>
							<a href="#">About Me</a>
							<a href="#">My Workks</a>
							<a href="#">Testimonials</a>								
						</div>
						<div className={style.navigation_item}>
							<h4>Clients</h4>
							<a href="#">Klovesto</a>
							<a href="#">Nukeway</a>
							<a href="#">Cloven's</a>
							<a href="#">Menvol</a>		
						</div>
						<div className={style.navigation_item}>
							<h4>Portfolio</h4>
							<a href="#">Events</a>
							<a href="#">Portrait</a>
							<a href="#">Branding</a>
							<a href="#">Commerciale</a>
							<a href="#">Wedding</a>
						</div>
						<div className={style.navigation_item}>
							<h4>Services</h4>
							<a href="#">Portraits</a>
							<a href="#">Events</a>
							<a href="#">Commercial</a>
						</div>
					</div>
				</div>
				<img className={style.second_child} src={symbol} alt="" />
			</div>
			<div className={style.footer_bottom}>
				<div className={style.bottom_content}>
					<div className={style.bottom_item}>
						<p>Terms & Conditions</p>
						<p>Privacy Policy</p>
					</div>
					<div className={style.bottom_item_center}>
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
					<div className={style.bottom_item_end}>
						<p>
						© 2024 Damien Braun Photography. All rights reserved.
						</p>
					</div>
				</div>
			</div>
		</footer>
	)
}

export default Footer;