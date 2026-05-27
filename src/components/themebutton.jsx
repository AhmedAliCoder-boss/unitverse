import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { toggleTheme } from '../redux/slices/themeSlice'
import '../css/themebutton.css'

const ThemeButton = () => {
  const dispatch = useDispatch()
  const { theme } = useSelector((state) => state.theme)

  const handleToggle = () => {
    dispatch(toggleTheme())
  }

  return (
    <div>
      <label className="switch">
        <input 
          type="checkbox" 
          checked={theme === 'dark'}
          onChange={handleToggle}
        />
        <span className="slider"></span>
        <span className="clouds_stars"></span>
      </label>
    </div>
  )
}

export default ThemeButton