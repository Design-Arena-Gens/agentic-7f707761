"use client";
import Link from 'next/link';
import NavLink from './NavLink';

export default function Header(){
  return (
    <header className="header">
      <nav className="nav container">
        <Link className="brand" href="/">
          <span className="logo"/>
          <span>EcoCycle</span>
        </Link>
        <div className="navlinks">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/services">Services</NavLink>
          <NavLink href="/recycling-guide">Guide</NavLink>
          <NavLink href="/schedule-pickup">Schedule</NavLink>
          <NavLink href="/contact">Contact</NavLink>
        </div>
      </nav>
    </header>
  );
}
