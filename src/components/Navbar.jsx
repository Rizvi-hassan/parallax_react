import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav
    style={{
        position:'fixed',
        top: '0',
        left: '3rem',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: '3rem',
        padding: '1rem 2rem',
        zIndex: '10',
        width: 'fit-content',
        background: 'transperent',
        backdropFilter: 'blur(5px)',
        
    }}>
        <Link to={'/'} className='text-white hover:underline'>Moon and Land</Link>
        <Link to={'/firewatch'} className='text-white hover:underline' >FireWatch</Link>
        <Link to={'/firewatch2'} className='text-white hover:underline' >FireWatch2</Link>
    </nav>
  )
}

export default Navbar