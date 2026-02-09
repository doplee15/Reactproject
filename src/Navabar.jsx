import React from 'react'
import { Link } from 'react-router-dom'

export default function Navabar() {
  return (
    <div>

      <nav >
        <div className="r3" style={{backgroundColor:"green" ,height:"50px" ,padding:"20px"}}>
        <ul style={{listStyleType:"none",gap:"210px",display:"flex"}}>
             <li className='nav'><Link to="Home"  style={{textDecoration:"none"}}>Home</Link></li>
             <li className='nav'><Link to="About" style={{textDecoration:"none"}}>About</Link></li>
             <li className='nav'><Link to="Contact" style={{textDecoration:"none"}}>Contact</Link></li>
             <li className='nav'> <Link to="Shop" style={{textDecoration:"none"}}>Shop</Link></li>
             <li className='nav'><Link to="Login" style={{textDecoration:"none"}}>Login</Link></li>
        </ul>
        </div>
      </nav>

    </div>
  )
}
