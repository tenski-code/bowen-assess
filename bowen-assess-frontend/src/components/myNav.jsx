import React from 'react'
import viteLogo from '../assets/vite.svg'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router'
import { useAuth } from '../contexts/AuthContext'


const NavBar = () => {

    const {user} = useAuth()
  return (
    <header className='flex items-center justify-between p-6'>
        <a href="" className='flex gap-0.5'>
            <img src={viteLogo} alt="logo-image" />
            <h1 className='text-2xl'>
            Bowen Assess
            </h1>
        </a>
        
        <nav className='flex items-center gap-1 md:gap-1.5'>
            <a href="#how-it-works">
                <span>How it Works</span>
            </a>
            <a href="#pricing">
                <span>Pricing</span>
            </a>
            <a href="#faq">
                <span>FAQ</span>
            </a>
            
            {user === null ?
                <Link to='/register'>
                    <Button>Register</Button>
                </Link> 
            : 
                <Link to='/dashboard'>
                    <Button>Dashboard</Button>
                </Link> 
            }
            
        </nav>
    </header>
  )
}

export default NavBar