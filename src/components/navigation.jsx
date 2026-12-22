import { NavLink } from "react-router-dom";
function NavBar() {
  return (
    <nav className="bg-blue-400 text-white p-[6px] shadow-lg rounded-xl w-fit mx-auto mb-[15px] mt-[5px]">
      <ul className="flex items-center justify-center gap-4">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>
        <li>
          <NavLink to="/help">Help</NavLink>
        </li>
      </ul>
    </nav>
  );
}
export default NavBar;
