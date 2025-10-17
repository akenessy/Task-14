import style from './style.module.css'
import Data from './Data'
import design from './images/designe.png'
interface AwardsItemProps {
	numbers: string;
	descriptions: string;
}
const AwardsItem: React.FC<AwardsItemProps> = ({numbers, descriptions}) => {
	return (
		<div className={style.awards_container}>
			<p>{numbers}</p>
			<span>{descriptions}</span>
		</div>
	)
}
const About:React.FC = () => {
	const awards = Data;
	return (
		<section className={style.about_container}>
			<div className={style.about_innerContainer}>
				<div className={style.header_about}>
					<div className={style.header_text}>
							<p>ABOUT</p>
							<h2>About damien braun</h2>
					</div>
				</div>
				<div className={style.demian_awards}>
					{awards.map((item, index) => (
						<AwardsItem
						key={index}
						numbers = {item.numbers}
						descriptions = {item.descriptions}
						/>
					))}
				</div>
			</div>
			<div className={style.for_design}>
				<img src={design} />
				<p>Scroll Down To See My Journey</p>
			</div>
		</section>
	)
}

export default About