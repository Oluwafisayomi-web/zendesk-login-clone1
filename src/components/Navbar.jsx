import React from 'react'

const Navbar = () => {
  return (
    <nav className = "navbar">
        <div className="logo">Zendesk</div>
        <div className="nav-actions">
            <button className="try-btn">Try for free</button>
            <button className="demo-btn">View demo</button>
        </div>
    </nav>
  )
}

export default Navbar