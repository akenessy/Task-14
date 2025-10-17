import Home from './home/Home'
import About from './about/About'
import Services from './services/Services'
import Faq from './faq/Faq'
import Portfolio from './portfolio/Portfolio'
import Testmonials from './testmonials/Testmonials'
import style from './style.module.css'
const Main = () => {
	return (
		<main className={style.main_container}>
			<Home/>
			<About/>
			<Services/>
			<Portfolio/>
			<Faq/>
			<Testmonials/>
		</main>
	)
}
export default Main