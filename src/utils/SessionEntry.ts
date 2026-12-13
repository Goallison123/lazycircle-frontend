import { Navigate, Link } from "react-router-dom"

import Login from "../pages/Login"

export function SessionEntry(){
    const token = localStorage.getItem("access")
    
    if (!token) {
        return <Login />
    }
}