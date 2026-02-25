import React from 'react'
import useToggle from '../Hooks/useToggle'

const ThemeSwitcher = () => {

    const [isDark, toggleTheme] = useToggle()


  return (
    <div align="center"
    
    style={{
        backgroundColor: isDark ? "black" : "white",
        color : isDark ? "white" : "black"
    }}
    >
        <h2>{isDark ? "Dark Mode" : "Light Mode"}</h2>

        <button onClick={toggleTheme}>Toggle Theme</button>

    </div>
  )
}

export default ThemeSwitcher