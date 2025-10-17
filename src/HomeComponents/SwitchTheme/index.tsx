import { useContext } from "react";
import { ThemeContext } from "../../App";

const SwitchTheme = () => {
	
	const currentTheme = useContext(ThemeContext);

	const handleClick = () => {
		if (currentTheme?.theme === "Dark") {
			currentTheme.setTheme("Light");
		}else {
			currentTheme?.setTheme("Dark");
		}
	}

	return (
		<button onClick={handleClick}>{currentTheme?.theme}</button>
	)
}
export default SwitchTheme;