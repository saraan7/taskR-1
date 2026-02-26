
import "./NavBar.css";
const NavBar = () => {
  return (
    <nav>
      <h2 className="logo">
        Healthy<span>Life</span>
      </h2>

      <ul>
        <li><a href="#">Home</a></li>
        <li><a href="#">Products</a></li>
        <li><a href="#">About</a></li>
        <li><a href="#">Contact</a></li>
      </ul>
    </nav>
  );
};


export default NavBar
