import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL

const api = axios.create({
        baseURL
    })

    api.interceptors.request.use(
        (config) => {
            const token = localStorage.getItem('token')

            if(token){
                config.headers.Authorization = `Bearer ${token}`
            }
            return config
        },
        (error) => Promise.reject(error)
    )


export async function apiFetch(path,options={}) {
    try {
       const res = await api({
            url:path,
            ...options
        })
        return res.data
    } catch (e) {
        console.log('Couldnt Feth Data',e.response?.data?.message || e.message)
        throw e.response?.data?.message || e.message
    }
}