import './App.css'
import Header from './HomeComponents/header/Header'
import Main from './HomeComponents/main/Main'
import Footer from './HomeComponents/footer/Footer'
import MainAbout from './AboutComponents/MainAbout/MainAbout'
import { Dispatch, createContext, useState } from 'react'
import Portfolio from './PortfolioComponent/Portfolio'

type ContextTheme = {
  theme: string, 
  setTheme: Dispatch<React.SetStateAction<string>>
}

export const ThemeContext = createContext<ContextTheme | null>(null);

function App() {
  const [theme, setTheme] = useState("Dark")
  const [activePage, setActivePage] = useState('home')

  const handlePageChange = (page: string) => {
    setActivePage(page);
  }

  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      <div className={`container ${theme}`}>
        <Header handlePageChange={handlePageChange}/>
        <div className={`page home ${activePage === 'home' ? 'active' : ''}`}>
          <Main/>
        </div>
        <div className={`page about ${activePage === 'about' ? 'active' : ''}`}>
          <MainAbout/>
        </div>
        <div className={`page portfolio ${activePage === 'portfolio' ? 'active' : ''}`}>
          <Portfolio/>
        </div>
        <div className={`page services ${activePage === 'services' ? 'active' : ''}`}>
          {/* ... */}
        </div>
        <Footer/>
      </div>
    </ThemeContext.Provider>
  )
}

export default App
