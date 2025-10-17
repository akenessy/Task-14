import style from './style.module.css' 
import infinity from '../images/infinityLogo.svg'
import omega from '../images/omegaLogo.svg'
import wheel from '../images/wheelLogo.svg'
import high from '../images/highLogo.svg'
import edge from '../images/edgeLogo.svg'
 
const PortfolioCompany = () => {
	return(
		<section className = {style.company_container}>
			<p>bRANDS i hAVE wORKED wITH</p>
			<div className={style.container_item}>
				<a href="" className={style.container_link}>
					<img src={infinity} alt="" />
				</a>
				<a href="" className={style.container_link}>
					<img src={omega} alt="" />
				</a>
				<a href="" className={style.container_link}>
					<img src={wheel} alt="" />
				</a>
				<a href="" className={style.container_link}>
					<img src={high} alt="" />
				</a>
				<a href="" className={style.container_link}>
					<img src={edge} alt="" />
				</a>
			</div>
		</section>
	)
 }

 export default PortfolioCompany;