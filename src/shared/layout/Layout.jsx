import { Link, NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.scss';
const menuItems = [
  { to: '/products', label: '상품 목록' },
  { to: '/brand', label: '브랜드 소개' },
  { to: '/checkout', label: '주문하기' }
];

export default function Layout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header style={{ borderBottom: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px' }}>
          <Link to="/" style={{ fontWeight: 700, fontSize: 20, textDecoration: 'none', color: '#000' }}>
            React Toy Project
          </Link>
          <nav style={{ marginTop: 12, display: 'flex', gap: 12 }} className={styles.navMenu}>
            {menuItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  color: isActive ? '#111827' : '#6b7280',
                  fontWeight: isActive ? 700 : 500
                })}
              >
                {item.label}        
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '24px 16px' }}>
          <Outlet />
        </div>
      </main>

      <footer style={{ borderTop: '1px solid #e5e7eb' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '16px', color: '#6b7280' }}>
          React Toy Project
        </div>
      </footer>
    </div>
  );
}
