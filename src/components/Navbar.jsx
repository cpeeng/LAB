import { NavLink, useLocation } from 'react-router-dom'

export default function Navbar() {
  useLocation()
  console.log('[render] Navbar')
  return (
    <nav>
      <NavLink to="/">Home</NavLink>
      <NavLink to="/items">Items</NavLink>
      <NavLink to="/about">About</NavLink>
      <span>ตัวอย่างเฉลย · 68xxxxxxxx · URL: {window.location.href}</span>
    </nav>
  )
}
