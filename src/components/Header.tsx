import { Link, NavLink } from 'react-router-dom'

import { useState } from 'react'

export function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="logo logo--brand">JuneCancun.com</Link>
        <button className="nav__toggle" aria-label="Toggle navigation" onClick={() => setOpen(v => !v)}>☰</button>
        <nav className={open ? 'nav is-open' : 'nav'} onClick={() => setOpen(false)}>
          <NavLink to="/about" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>About</NavLink>
          <NavLink to="/books" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Books</NavLink>
          <NavLink to="/blog" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Blog</NavLink>
          <NavLink to="/speaking" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Speaking</NavLink>
          <NavLink to="/companies" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Companies</NavLink>
          <NavLink to="/newsletter" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Newsletter</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? 'nav__link is-active' : 'nav__link'}>Contact</NavLink>
        </nav>
      </div>
    </header>
  )
}
