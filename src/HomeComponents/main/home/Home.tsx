import style from './style.module.css'
import imageButton from './images/Button.svg'
import imageClip from './images/Abstract Design.svg'
import imageContainer from './images/ImagesContainer.png'
import Animation from '../../animation/AnimationLine'
const Home = () => {
	return (
		<section className={style.home_contianer}>
			<div className={style.home_letswork}>
				<div className={style.demian_braun}>
					<p>STUNNING PHOTOGRAPHY BY</p>
					<h1>DEMIAN BRAUN</h1>
				</div>
				<div className={style.image_center}>
					<img className={style.clip} src={imageClip} alt="" />
				</div>
				<div className={style.lets_work}>
					<div>
						<p>
							LETS 
							<a href="#">
								<img src={imageButton} alt="" />
							</a>
						</p>
						<span>
								WORK TOGETHER
						</span>
					</div>
				</div>
			</div>
			<Animation/>
			<div className={style.home_images}>
				<img src={imageContainer} alt="" />
			</div>
		</section>
	)
}
export default Home 