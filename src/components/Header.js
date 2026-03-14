import React, { useEffect, useState } from 'react'
import { useHistory } from 'react-router'
// import logo from '../images/Logo.png'

function Header() {
    const [username, setusername] = useState('')
    const history = useHistory();
    useEffect(() => {
        setusername(JSON.parse(localStorage.getItem('user')).name)
        console.log(`username`, username)
    }, [])
    const logOutBtn = () => {
        localStorage.setItem('m-token', '')
        history.push('/login');
    }
    return (
        <>
            <header className='flex space_between'>
                <div className='logo'>
                    <img className='image' src='pictures/logo.jpg' />
                </div>
                <div className='right-text'>
                    <p>{username} | <button className="primary-btn" onClick={logOutBtn}>Log Out</button></p>
                </div>
            </header>
        </>
    )
}

export default Header
