import {createContext, useContext, useEffect, useState} from 'react'
import { apiFetch } from '@/lib/apiFetch'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from "sonner";


const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const queryClient = useQueryClient()
    

    const token = localStorage.getItem('token')
        const {data:user, isLoading, error} = useQuery({
            queryKey:['currentUser'],
            queryFn: () => apiFetch('/auth/'),
            enabled:Boolean(token),
            retry:false
        })

    const registerMutation = useMutation({
            mutationFn: async (userData) => {
                const response = await apiFetch('/auth/signup',{
                data:userData ?? '',
                method:'POST'
            })
                return response
            },
            retry:false,
            onSuccess: (response) => {
                if(response?.token){
                    localStorage.setItem('token',response.token)
                    queryClient.setQueriesData(['currentUser'],response.user)
                    //console.log(response)
                }
                queryClient.invalidateQueries({queryKey:['currentUser']})
            },
            onError: (err) => {
                toast.error(`Failed to register user`, {
                    description:
                        err?.message ||
                        "Something went wrong while trying to register user. Please try again.",
                });
            },
        })
    

    const loginMutation = useMutation({
            mutationFn: async (userData) => {
                const response = await apiFetch('/auth/login',{
                data:userData ?? '',
                method:'POST'
            })
                return response
            },
            retry:false,
            onSuccess: (response) => {
                if(response?.token){
                    localStorage.setItem('token',response.token)
                    queryClient.setQueryData(['currentUser'],response.user)
                    //console.log(response)
                }
                queryClient.invalidateQueries({queryKey:['currentUser']})
            },
            onError: (err) => {
                toast.error(`Failed to log in`, {
                    description:
                        err?.message ||
                        "Something went wrong while trying to log in. Please try again.",
                });
            },
        })

    const logOut = async () => {
        try {
                const response = await apiFetch('/courses/logout',{
                method:'POST'
            })
            //console.log(response)
        } catch (e) {
            console.log('Request failed to log out of sshub',e)
        } finally{
            localStorage.removeItem('token')
            localStorage.removeItem('sshub_token')
            queryClient.setQueryData(['currentUser'],null)
            queryClient.setQueryData(['currentSshubUser'],null)
            queryClient.removeQueries({queryKey:['currentUser']})
            queryClient.removeQueries({queryKey:['currentSshubUser']})
        }

        //const response = await fetch('/courses/logout')        
        
    }

    const isLoggedIn = Boolean(user)

  return (
    <AuthContext.Provider value = {{
        registerMutation, 
        loginMutation, 
        logOut, 
        isLoading, 
        user: user ?? null,
        isLoggedIn
        }} >
    {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)