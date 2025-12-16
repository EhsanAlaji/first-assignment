import React from 'react'
import {  Link, NavLink } from 'react-router'

export default function Navbar() {
  return (
<>




  <nav className="navbar navbar-expand-lg  ">
  <div className="container">
    
  <NavLink className='text-decoration-none text-dark fs-1 text-white' to={"/"}>Start Framework</NavLink>
    
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#navbarSupportedContent"
      aria-controls="navbarSupportedContent"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav ms-auto mb-2 mb-lg-0 text-white">
        <li className="nav-item text-white">
          <NavLink className="nav-link active text-white" aria-current="page" to="/about">
            About
          </NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link text-white" to="/protifilo">
            portfolio
          </NavLink>
        </li>
        <li className="nav-item">
          <Link className="nav-link text-white" to="/contact">
            contact
          </Link>
        </li>
     
      </ul>

    </div>
  </div>
</nav>
{/* <div className='navbar d-flex text-white justify-content-around align-items-center  p-3'>
    <div><h1><NavLink className='text-decoration-none text-white fs-1' to={"/"}>Start Framework</NavLink></h1></div>

    <div>
        <ul className='d-flex mb-0 pb-0 justify-content-around align-items-center list-unstyled gap-4 m-0 p-0'>
            <li><NavLink  className='text-decoration-none text-white fs-5' to="/About">About</NavLink></li>
            <li><NavLink className='text-decoration-none text-white fs-5' to="/protifilo">protoifilo</NavLink></li>
            <li><NavLink className='text-decoration-none text-white fs-5' to="/Contact">Contact</NavLink></li>
        </ul>
    </div>
</div> */}
</>
  )
}
