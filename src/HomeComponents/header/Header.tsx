import Logo from './logo/Logo'
import Navigation from './navigation/Navigation'
import Contact from './contact_info/Contact'
import style from './style.module.css'

interface HeaderProps {
	handlePageChange: (page: string) => void;
  }
const Header: React.FC<HeaderProps> = ({handlePageChange}) => {
	return(
		<header className={style.header_container}>
			<div className={style.header_wrapper}>
				<Logo/> 
				<Navigation handlePageChange={handlePageChange}/>
				<Contact/>
			</div>
		</header>
	)
};
export default Header;