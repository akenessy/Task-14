import SwitchTheme from '../../SwitchTheme'
import style from './style.module.css'
const Contact = () => {
	return (
		<div className={style.buttons_container}>
			<button>
				Contact Me
			</button>
			<SwitchTheme/>
		</div>
	)
}

export default Contact