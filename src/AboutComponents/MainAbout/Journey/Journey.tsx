import journey from './Data'
import style from './style.module.css'

interface JourneyItemProps {
	year: number;
    description: string;
}


const JourneyItem: React.FC<JourneyItemProps> = ({ year, description }) => {
	return (
		<div className={style.data_items}>
            <div className={style.item_year}>Year - {year}</div>
            <div className={style.item_description}>{description}</div>
        </div>
	)
}

const Journey:React.FC = () => {
	const journeyData = journey;
	return (
		<section className={style.journey_container}>
			<div className={style.journey_header}>
				<div className={style.header_text}>
					<p>Journey</p>
					<h2>Damien's Journey - A Timeline</h2>
				</div>
			</div>
			<div className={style.journey_data}>
				{journeyData.map((item, index) => (
					<JourneyItem
					key={index} 
					year={item.year}					
					description = {item.description}
					/>
				))}
			</div>
		</section>
	)
}

export default Journey