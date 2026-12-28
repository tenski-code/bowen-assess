import {createContext, useContext, useEffect, useState} from 'react'
import { apiFetch } from '@/lib/apiFetch'
import { QueryClient, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'


const SshubContext = createContext()

export const SshubProvider = ({children}) => {
    const queryClient = useQueryClient()
    

    const sshubToken = localStorage.getItem('sshub_token')
        const {data:sshubUser, isLoading, error} = useQuery({
            queryKey:['currentSshubUser'],
            queryFn: () => apiFetch('/courses/me'),
            enabled:Boolean(sshubToken),
            retry:false
        })

    const sshubLoginMutation = useMutation({
            mutationFn: async (userData) => {
                const response = await apiFetch('/courses/login',{
                data:userData ?? '',
                method:'POST'
            })
                return response
            },
            retry:false,
            onSuccess: (response) => {
                if(response?.newUser){
                    localStorage.setItem('sshub_token',JSON.stringify(response.newUser))
                    queryClient.setQueryData(['currentSshubUser'],response.newUser)
                    //console.log(response)
                }
                queryClient.invalidateQueries({queryKey:['currentSshubUser']})
            }
        })


    const isLoggedInSshub = Boolean(sshubUser)

  return (
    <SshubContext.Provider value = {{
        sshubLoginMutation, 
        isLoading, 
        sshubUser: sshubUser ?? null,
        isLoggedInSshub
        }} >
    {children}
    </SshubContext.Provider>
  )
}

export const useSshub = () => useContext(SshubContext)