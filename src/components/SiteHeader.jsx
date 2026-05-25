import { Link, NavLink } from "react-router";

export default function SiteHeader() {
  return (
    <header className="header">
      <Link className="brand" to="/">
        Nested Dashboard
      </Link>

      <nav className="nav">
        <NavLink to="/" end>
            總覽
        </NavLink>
        <NavLink to="/dashboard/profile">個人資料</NavLink>
        <NavLink to="/dashboard/settings">設定</NavLink>
      </nav>
    </header>
  );
}