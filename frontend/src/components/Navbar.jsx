import React, { useState } from 'react'
import '../componentStyles/Navbar.css'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import PersonAddIcon from '@mui/icons-material/PersonAdd'
import CloseIcon from '@mui/icons-material/Close'
import MenuIcon from '@mui/icons-material/Menu'
import '../pageStyles/Search.css';
import { useDispatch, useSelector } from 'react-redux';


const Navbar = () => {
  const [isMenuOpen , setIsmenuOpen] = useState(false);
  const [isSearchOpen , setIsSearchOpen] = useState(false);
  const [searchQuery , setSearchQuery] = useState("");
  const toggleSearch = ()=> setIsSearchOpen(!isSearchOpen);
  const navigate = useNavigate();
 
  const {isAuthenticated} =useSelector(state => state.user) ;
  const {cartItem} =useSelector(state => state.cart) ;
  const  toggleMenu = ()=>{
    setIsmenuOpen(!isMenuOpen);
  }
  

  const handleSubmit =(e)=>{
    e.preventDefault();
      console.log(searchQuery)
    if(searchQuery.trim()){
      navigate(`/products?keyword=${encodeURIComponent(searchQuery.trim())}`);

    }else{
      navigate(`/products`);
    }
    setSearchQuery("");
  }
  return (
    <div className="navbar bg-linear-65 from-purple-500 to-pink-500">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to={"/"} onClick={() => setIsmenuOpen(false)}>
            𝙴𝚊𝚜𝚢𝙱𝚞𝚢
          </Link>
        </div>
        <div className={`navbar-links ${isMenuOpen ? "active" : ""}`}>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about-us">About us</Link>
            </li>
            <li>
              <Link to="/contact-us">Contact us</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-icons">
          <div className="search-container">
            <form className={`search-form ${isSearchOpen ? "active" : ""}`}
             onSubmit={handleSubmit}
            >
              <input
                type="text"
                className="search-input"
                placeholder="Search products..."
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button
              
                className="search-icon"
                onClick={toggleSearch}
              >
                <SearchIcon />
              </button>
            </form>
          </div>

          <div className="cart-container">
            <Link to={"/cart"}>
              <ShoppingCartIcon className="icon text-white" />
             {cartItem.length>0 &&  <span className="cart-badge">{cartItem.length}</span>}
            </Link>
          </div>
          {!isAuthenticated && (
            <Link to={"/register"} className="register-link">
              <PersonAddIcon className="text-white" />
            </Link>
          )}

          <div className="navbar-hamburger" onClick={toggleMenu}>
            {isMenuOpen ? (
              <CloseIcon className="icon" />
            ) : (
              <MenuIcon className="icon" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar
