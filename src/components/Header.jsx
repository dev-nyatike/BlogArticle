
import React from 'react'

const Header = ({ name, image, about }) => {
  return (
    <header className="navbar">

      <a href="/" className="brand">
        <h1>{name}</h1>
      </a>

      <aside className="about">
         <p>{about}</p>
        <a href="/" className="logo-link">
          <img src={image} alt="blog logo" />
        </a>
       
      </aside>

    </header>
  )
}

export default Header
