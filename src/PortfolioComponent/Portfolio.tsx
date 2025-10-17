 import style from './style.module.css'
 import PortfolioMain from './PortfolioMain/PortfolioMain'
import PortfolioCompany from './PortfolioCompany/PortfolioCompany'
import PortfolioPhoto from './PortfolioPhotos/PortfolioPhoto'
import Testmonials from '../HomeComponents/main/testmonials/Testmonials'
 const Portfolio = () => {
	return(
		<main className={style.main_container}>
			<PortfolioMain />
			<PortfolioCompany/>
			<PortfolioPhoto/>
			<Testmonials />
		</main>
	)
 }
 export default Portfolio