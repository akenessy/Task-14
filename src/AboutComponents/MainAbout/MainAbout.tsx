import Testmonials from "../../HomeComponents/main/testmonials/Testmonials"
import Biography from "./Biography/Biography"
import Journey from "./Journey/Journey"
import About from "./about/About"
import style from './style.module.css'
const MainAbout = () => {
	return (
		<main className = {style.main_container}>
			<About/>
			<Biography/>
			<Journey/>
			<Testmonials/>
		</main>
	)
}
export default MainAbout