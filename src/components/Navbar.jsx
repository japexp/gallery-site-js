'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <div className="logo-bar">
        <Link href="/" className="logo" onClick={closeMenu}>
          <img src="/images/logo.png" alt="Логотип" className="logo-mark" />
          <span>Онлайн Галерея</span>
        </Link>
      </div>

      <nav className="navbar" style={{ zIndex: 1000 }}>
        <div className="nav-inner">
          <button 
            className={`hamburger ${isOpen ? 'active' : ''}`}
            onClick={toggleMenu}
            type="button"
          >
            <span></span>
          </button>

          <ul 
            className={`menu ${isOpen ? 'mobile-open' : ''}`}
            style={{ 
              transform: isOpen ? 'translateY(0)' : 'translateY(-200%)',
              transition: 'transform 0.4s ease-in-out'
            }}
          >
            <li><Link href="/" className={pathname === '/' ? 'active' : ''} onClick={closeMenu}>Главная</Link></li>
            <li><Link href="/epochs" className={pathname === '/epochs' ? 'active' : ''} onClick={closeMenu}>Эпохи</Link></li>
            <li><Link href="/artists" className={pathname === '/artists' ? 'active' : ''} onClick={closeMenu}>Художники</Link></li>
            <li><Link href="/styles" className={pathname === '/styles' ? 'active' : ''} onClick={closeMenu}>Направления</Link></li>
          </ul>
        </div>
      </nav>

      <div 
        className={`nav-overlay ${isOpen ? 'show' : ''}`} 
        onClick={closeMenu}
        style={{ 
          display: isOpen ? 'block' : 'none',
          opacity: isOpen ? 1 : 0
        }}
      ></div>
      <div className="spacer"></div>
    </>
  );
}