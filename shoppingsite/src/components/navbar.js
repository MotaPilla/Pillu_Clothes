import React from 'react';
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <section className='header'>
      <div className='companyname'>
        <h1><pre>𝔗𝔥𝔢 𝔚𝔞𝔯𝔡𝔯𝔬𝔟𝔢 ℭ𝔬.</pre></h1>
      </div>
      <div className="navbar">
        <Link to='/'><h5 className='nav'>Home</h5></Link>
        <Link to='/shop'><h5 className='nav'>Shop</h5></Link>
        <Link to='/custom'><h5 className='nav'>Custom</h5></Link>
        <Link to='/about'><h5 className='nav'>About</h5></Link>
        <Link to='/testimonials'><h5 className='nav'>Testimonials</h5></Link>
      </div>
    </section>
  );
}

export default Navbar;

