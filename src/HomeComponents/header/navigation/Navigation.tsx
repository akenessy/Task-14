import style from './style.module.css'
import React from 'react';

interface NavigationProps {
    handlePageChange: (page: string) => void;
}
const Navigation:React.FC<NavigationProps> = (props) => {
	
	const handleClick = (page: string) => {
		props.handlePageChange(page);
	}
	return (
		
		<nav className={style.navigation_container}>
			<a href="#" onClick={() => handleClick('home')}>Home</a>
			<a href="#" onClick={() => handleClick('about')}>About me</a>
			<a href="#" onClick={() => handleClick('portfolio')}>Portfolio</a>
			<a href="#" onClick={() => handleClick('services')}>Services</a>
		</nav>
	)
}
export default Navigation