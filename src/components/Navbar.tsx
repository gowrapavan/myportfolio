import { Link, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { FaBars, FaTimes, FaColumns, FaMoon, FaSun } from 'react-icons/fa';
import { useTheme } from '../hooks/useTheme';
import { useSidebarDrawer, sidebarDrawer } from '../hooks/useSidebarDrawer';
import { profile } from '../data/profile';

// In-page sections (home) and separate pages.
const sectionLinks = [
  { name: 'Home', path: '/', id: 'home' },
  { name: 'Career', path: '/#experience', id: 'experience' },
  { name: 'Projects', path: '/#projects', id: 'projects' },
  { name: 'Skills', path: '/#skills', id: 'skills' },
  { name: 'Certificates', path: '/#accomplishments', id: 'accomplishments' },
];
const pageLinks = [
  { name: 'Posts', path: '/posts' },
  { name: 'Logs', path: '/logs' },
];

const NAV_H = 50;
const MOBILE_BREAKPOINT = 850;
const AVATAR = 'https://avatars.githubusercontent.com/u/160145497?v=4';

const Navbar = () => {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  // The menu is stored together with the route it was opened on, so navigating closes it without an effect.
  const [menuOpenPath, setMenuOpenPath] = useState<string | null>(null);
  const location = useLocation();
  const isMenuOpen = isMobile && menuOpenPath === location.pathname;
  const closeMenu = () => setMenuOpenPath(null);
  const [theme, toggleTheme] = useTheme();
  const drawer = useSidebarDrawer();
  const isDark = theme === 'dark';

  const isHome = location.pathname === '/';
  const isPostsPage = location.pathname.startsWith('/posts');

  const styles: Record<string, CSSProperties> = {
    nav: {
      position: 'fixed',
      top: 0,
      zIndex: 50,
      width: '100%',
      backgroundColor: isScrolled || isMenuOpen ? 'var(--nav-bg, rgba(255, 255, 255, 0.98))' : 'transparent',
      backdropFilter: isScrolled || isMenuOpen ? 'blur(8px)' : 'none',
      borderBottom: isScrolled || isMenuOpen ? '1px solid var(--l-e2e8f0, #e2e8f0)' : '1px solid transparent',
      transition: 'background-color 0.3s ease-in-out, border-color 0.3s ease-in-out',
      color: 'var(--t-0f172a, #0f172a)',
      fontFamily: '"Inter", sans-serif',
      height: `${NAV_H}px`,
      boxSizing: 'border-box',
    },
    container: {
      // one shared page width (same as every section and the footer)
      maxWidth: 'var(--shell-max, 1280px)',
      margin: '0 auto',
      padding: '0 var(--shell-gutter, 24px)',
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: '100%',
    },
    leftGroup: { display: 'flex', alignItems: 'center', gap: '0.5rem' },
    sidebarToggleBtn: {
      display: isMobile && isPostsPage ? 'flex' : 'none',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.1rem',
      color: 'var(--t-64748b, #64748b)',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      padding: '4px',
      marginLeft: '-4px',
    },
    logoGroup: { display: 'flex', alignItems: 'center', gap: '0.75rem', textDecoration: 'none', color: 'inherit', zIndex: 60 },
    logoIcon: { height: '28px', width: '28px', borderRadius: '50%', objectFit: 'cover', display: 'block' },
    logoText: { fontSize: '1.1rem', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--t-0f172a, #0f172a)', whiteSpace: 'nowrap' },
    desktopLinks: {
      display: isMobile ? 'none' : 'flex',
      gap: '0.25rem',
      fontSize: '0.9rem',
      fontWeight: 500,
      alignItems: 'stretch',
      height: '100%',
    },
    themeBtn: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '32px',
      height: '32px',
      flex: 'none',
      margin: 'auto 0 auto 0.5rem',
      borderRadius: '50%',
      border: '1px solid var(--l-e2e8f0, #e2e8f0)',
      background: 'transparent',
      color: isDark ? '#facc15' : '#0284c7',
      fontSize: '0.9rem',
      cursor: 'pointer',
    },
    menuButton: {
      display: isMobile ? 'flex' : 'none',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '1.25rem',
      cursor: 'pointer',
      color: 'var(--t-0f172a, #0f172a)',
      zIndex: 60,
      background: 'transparent',
      border: 'none',
      padding: '5px',
    },
    mobileMenu: {
      position: 'absolute',
      top: `${NAV_H}px`,
      left: 0,
      width: '100%',
      backgroundColor: 'var(--b-ffffff, #ffffff)',
      borderBottom: '1px solid var(--l-e2e8f0, #e2e8f0)',
      display: 'flex',
      flexDirection: 'column',
      padding: '1rem 0',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      zIndex: 55,
    },
    link: {
      textDecoration: 'none',
      color: 'var(--t-475569, #475569)',
      transition: 'background-color 0.2s ease, color 0.2s ease',
      cursor: 'pointer',
      padding: '0 1.25rem',
      display: 'flex',
      alignItems: 'center',
      height: '100%',
      borderBottom: '3px solid transparent',
      boxSizing: 'border-box',
      marginBottom: '-1px',
    },
    activeLink: {
      // quiet active state: accent text + a short underline (no filled box)
      backgroundColor: 'transparent',
      color: 'var(--t-0284c7, #0284c7)',
      backgroundImage: 'linear-gradient(var(--t-0ea5e9, #0ea5e9), var(--t-0ea5e9, #0ea5e9))',
      backgroundSize: 'calc(100% - 2.5rem) 2px',
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center bottom',
      fontWeight: 600,
    },
    mobileLinkItem: {
      width: '100%',
      padding: '1rem 2rem',
      textAlign: 'left',
      borderLeft: '4px solid transparent',
      borderBottom: 'none',
      height: 'auto',
      backgroundColor: 'transparent',
      marginBottom: 0,
    },
    activeMobileLink: {
      backgroundColor: 'var(--b-f0f9ff, #f0f9ff)',
      color: 'var(--t-0284c7, #0284c7)',
      borderLeft: '4px solid #0284c7',
      borderBottom: 'none',
      fontWeight: 600,
    },
    divider: {
      height: '20px',
      width: '1px',
      backgroundColor: 'var(--b-cbd5e1, #cbd5e1)',
      margin: 'auto 0.5rem',
      display: isMobile ? 'none' : 'block',
    },
  };

  // viewport size -> desktop / mobile layout
  useEffect(() => {
    const onResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    onResize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // route change: close the posts drawer
  useEffect(() => {
    sidebarDrawer.set(false);
  }, [location.pathname]);

  // scroll: navbar background + which home section is active
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 10);
      if (!isHome) return;

      let best = 0;
      let current = 'home';
      sectionLinks.forEach((link) => {
        const section = document.getElementById(link.id);
        if (!section) return;
        const rect = section.getBoundingClientRect();
        const visible = Math.max(0, Math.min(window.innerHeight, rect.bottom) - Math.max(0, rect.top));
        if (visible > best) { best = visible; current = link.id; }
      });
      if (window.scrollY < 50) current = 'home';
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) current = 'accomplishments';
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string, id?: string) => {
    closeMenu();
    if (!isHome) return; // another page: <Link> navigates and ScrollToTop handles the #hash
    if (path.includes('#')) {
      e.preventDefault();
      const el = document.getElementById(path.split('#')[1]);
      if (el) {
        window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - (NAV_H + 10), behavior: 'smooth' });
        if (id) setActiveSection(id);
      }
    } else if (path === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const isActive = (name: string, path: string, id?: string) => {
    if (id) {
      if (isHome) return id === activeSection;
      return id === 'projects' && location.pathname.startsWith('/projects');
    }
    return location.pathname === path || location.pathname.startsWith(`${path}/`); // /posts and /posts/:id
  };

  const getLinkStyle = (name: string, path: string, id?: string, mobileMode = false): CSSProperties => {
    let style: CSSProperties = mobileMode ? { ...styles.link, ...styles.mobileLinkItem } : { ...styles.link };
    if (isActive(name, path, id)) {
      style = { ...style, ...(mobileMode ? styles.activeMobileLink : styles.activeLink) };
    } else if (hoveredLink === name) {
      style = { ...style, backgroundColor: mobileMode ? 'var(--b-f8fafc, #f8fafc)' : 'rgba(127, 144, 181, 0.12)', color: 'var(--t-1e293b, #1e293b)' };
    }
    return style;
  };

  const themeLabel = isDark ? 'Switch to light theme' : 'Switch to dark theme';

  const renderLinks = (mobileMode: boolean) => (
    <>
      {sectionLinks.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          style={getLinkStyle(item.name, item.path, item.id, mobileMode)}
          aria-current={isActive(item.name, item.path, item.id) ? 'page' : undefined}
          onMouseEnter={() => setHoveredLink(item.name)}
          onMouseLeave={() => setHoveredLink(null)}
          onClick={(e) => handleNavClick(e, item.path, item.id)}
        >
          {item.name}
        </Link>
      ))}
      <div
        style={mobileMode ? { width: '100%', height: '1px', backgroundColor: 'var(--b-e2e8f0, #e2e8f0)', margin: '0.5rem 0' } : styles.divider}
        role="separator"
      />
      {pageLinks.map((item) => (
        <Link
          key={item.name}
          to={item.path}
          style={getLinkStyle(item.name, item.path, undefined, mobileMode)}
          aria-current={isActive(item.name, item.path) ? 'page' : undefined}
          onMouseEnter={() => setHoveredLink(item.name)}
          onMouseLeave={() => setHoveredLink(null)}
          onClick={closeMenu}
        >
          {item.name}
        </Link>
      ))}
    </>
  );

  return (
    <nav className="site-nav" style={styles.nav} aria-label="Main">
      <div style={styles.container}>
        <div style={styles.leftGroup}>
          <button
            type="button"
            style={styles.sidebarToggleBtn}
            onClick={drawer.toggle}
            aria-label={drawer.isOpen ? 'Close posts sidebar' : 'Open posts sidebar'}
            aria-expanded={drawer.isOpen}
          >
            <FaColumns />
          </button>

          <Link to="/" style={styles.logoGroup} onClick={(e) => handleNavClick(e, '/')}>
            <img src={AVATAR} alt="" width={28} height={28} style={styles.logoIcon} />
            <span style={styles.logoText}>{profile.name}</span>
          </Link>
        </div>

        {/* mobile: theme + hamburger */}
        <div style={{ display: isMobile ? 'flex' : 'none', alignItems: 'center', gap: '0.5rem' }}>
          <button type="button" style={{ ...styles.themeBtn, margin: 0 }} onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {isDark ? <FaSun /> : <FaMoon />}
          </button>
          <button
            type="button"
            style={styles.menuButton}
            onClick={() => setMenuOpenPath(isMenuOpen ? null : location.pathname)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* desktop links */}
        <div style={styles.desktopLinks}>
          {renderLinks(false)}
          <button type="button" style={styles.themeBtn} onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}>
            {isDark ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        {isMobile && isMenuOpen && <div style={styles.mobileMenu}>{renderLinks(true)}</div>}
      </div>
    </nav>
  );
};

export default Navbar;
