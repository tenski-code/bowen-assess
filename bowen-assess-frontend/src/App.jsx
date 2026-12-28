import './App.css'
import { WelcomePage } from './pages/WelcomePage'
import Register from './pages/Register'
import { Routes,Route } from 'react-router'
import { Dashboard } from './pages/Dashboard'
import Courses from './pages/Courses'
import Preview from './pages/Preview'
import Login from './pages/Login'
import { useAuth } from './contexts/AuthContext'
import ConnectPortal from './pages/Preferences'
import Profile from './pages/Profile'
import { Navigate } from 'react-router'
import ProtectedRoute from './components/ProtectedRoute'
import PublicRoute from './components/PublicRoute'
import { DashboardLayout } from './layouts/DashBoardLayout'
import { Toaster } from "@/components/ui/sonner";
import NotFound from './components/NotFound'

function App() {

  const {isLoggedIn,isLoading,logOut} = useAuth()

  return (
    <>
    <Routes>

      <Route path='/' element={<WelcomePage />} />

      <Route element={<PublicRoute />} >
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={ <Login />} />
      </Route>
        
    

      <Route element={<ProtectedRoute />} >
        <Route element={<DashboardLayout handleSignOut={logOut} />}>
          <Route path='/dashboard' 
            element={isLoggedIn ? <Dashboard /> : 
            <Navigate to='/login' replace />} /> 
          <Route path='/preferences' element={<ConnectPortal />} />
          <Route path='/courses' element={<Courses />} />
          <Route path='/preview' element={<Preview />} />
          <Route path='/profile' element={<Profile />} />
        </Route>
      </Route>
         
      <Route path='*' element={<NotFound />} />
    </Routes>
    <Toaster richColors position="top-right" />
      
    </>
  )
}

export default App
