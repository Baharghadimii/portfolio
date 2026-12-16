import React, { useState, useRef, useEffect } from 'react'
import MenuIcon from '../home/menuIcon'
import Menu from '../menu'
import './index.sass'

const LINES = ['first-line', 'second-line', 'third-line']

const paintIcon = color => {
  LINES.forEach(id => {
    const line = document.getElementById(id)
    if (line) line.style.backgroundColor = color
  })
}

// The same menu as Home and Projects, for long scrolling pages. Put it first
// inside the page: everything after it dims while the menu is open.
export default function PageMenu() {
  const [menu, setMenu] = useState(false),
    [status, setStatus] = useState(''),
    [changeIcon, setChangeIcon] = useState(false),
    timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  const openMenu = () => {
    clearTimeout(timer.current)
    setStatus('slide-in')
    setChangeIcon(false)
    paintIcon('white')
    setMenu(true)
  }
  const closeMenu = () => {
    setStatus('slide-out')
    paintIcon('#83cff8')
    timer.current = setTimeout(() => setMenu(false), 1100)
  }
  const isOpen = menu && status === 'slide-in'

  return (
    <div className={`pm-layer${isOpen ? ' pm-open' : ''}`}>
      <div className="pm-icon">
        <MenuIcon openMenu={isOpen ? closeMenu : openMenu} changeIcon={changeIcon} />
      </div>
      {menu && <Menu
        status={status}
        changeIcon={() => {
          closeMenu()
          setChangeIcon(true)
        }} />}
    </div>
  )
}
