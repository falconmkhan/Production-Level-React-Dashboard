import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { Navigate } from "react-router-dom"

const AuthCheck = ({ children }) => {
    const { user, loading } = useContext(AuthContext)
    if (loading) return null
    if (!user) {
        return (
            <Navigate to='/login' replace />
            //     <Navigate to='register' replace />
        )
    }

    return children

}

export default AuthCheck