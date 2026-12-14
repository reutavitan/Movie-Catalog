import './App.css'
import { Outlet, NavLink } from 'react-router-dom'
function Layout() {
  return (
    <>
    <navBar>
      <NavLink to="/" >Home</NavLink> | <NavLink to="/movies">Movies</NavLink>
    </navBar>
    <Outlet />
    </>
  )
}

export default Layout
