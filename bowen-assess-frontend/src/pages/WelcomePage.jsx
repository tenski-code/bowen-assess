import React from 'react'
import NavBar from '../components/NavBar'
import { Footer } from '@/components/Footer'
import { WelcomeBody } from '@/components/WelcomeBody'
import { useAuth } from '@/contexts/AuthContext'

export const WelcomePage = () => {
  const {isLoggedIn} = useAuth()
  return (
    <>
    <NavBar />
    <WelcomeBody user={isLoggedIn} />
    <Footer />
    </>
        
  )
}
