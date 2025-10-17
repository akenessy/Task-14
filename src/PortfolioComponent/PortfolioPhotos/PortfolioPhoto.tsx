import style from './style.module.css'
import iconLeft from '../images/arrow-prev-small-svgrepo-com.svg'
import iconRight from '../images/arrow-next-small-svgrepo-com.svg'
import arrowLink from '../images/arrow_dia.svg'
import imageOne from '../images/chocowomen.png'
import imageTwo from '../images/women.png'
import imageThree from '../images/burbery.png'
const PortfolioPhoto = () => {
	return(
		<section className={style.portfolio_container}>
			<div className={style.portfolio_header}>
				<div className={style.header_text}>
					<h2>Portraits Photography</h2>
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
				</div>
			</div>
			<div className={style.portfolio_main}>
				<div className={style.portfolio_item}>
					<img src={imageOne} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Faces of Resilience</h4>
							<p>March 2022</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>												
				</div>
				<div className={style.portfolio_item}>
					<img src={imageTwo} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>A Wedding Tale</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>								
				</div>
				<div className={style.portfolio_item}>
					<img src={imageThree} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Product Elegance</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>						
				</div>
			</div>
			<div className={style.portfolio_header}>
				<div className={style.header_text}>
					<h2>Events Photography</h2>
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
				</div>
			</div>
			<div className={style.portfolio_main}>
				<div className={style.portfolio_item}>
					<img src={imageOne} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Faces of Resilience</h4>
							<p>March 2022</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>												
				</div>
				<div className={style.portfolio_item}>
					<img src={imageTwo} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>A Wedding Tale</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>								
				</div>
				<div className={style.portfolio_item}>
					<img src={imageThree} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Product Elegance</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>						
				</div>
			</div>
			<div className={style.portfolio_header}>
				<div className={style.header_text}>
					<h2>Commercial Photography</h2>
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
				</div>
			</div>
			<div className={style.portfolio_main}>
				<div className={style.portfolio_item}>
					<img src={imageOne} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Faces of Resilience</h4>
							<p>March 2022</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>												
				</div>
				<div className={style.portfolio_item}>
					<img src={imageTwo} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>A Wedding Tale</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>								
				</div>
				<div className={style.portfolio_item}>
					<img src={imageThree} alt="" />
					<div className={style.item_container}>
						<div className={style.item_info}>
							<h4>Product Elegance</h4>
							<p>January 2020</p>
						</div>
						<div className={style.project_link}>
							<p>VIEW PROJECT <img src={arrowLink} alt="" /></p>
						</div>
					</div>						
				</div>
			</div>
		</section>
	)
}
export default PortfolioPhoto