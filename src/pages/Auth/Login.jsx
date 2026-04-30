import { useState, useContext } from "react";
import { login } from "../../api/auth_api";
import { AuthContext } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import './AuthCss.css'

const Login = () => {

    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const { loginUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await login(form); // ✅ API CALL

            loginUser(res.data); // ✅ SAVE USER

            navigate("/"); // redirect dashboard

        } catch (error) {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="auth-container">
            <form onSubmit={handleSubmit} className="auth-form">

                <h2>Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    onChange={(e) =>
                        setForm({ ...form, email: e.target.value })
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    onChange={(e) =>
                        setForm({ ...form, password: e.target.value })
                    }
                />

                <button type="submit">Login</button>

                <p>
                    Don't have an account? <Link to="/register">Register</Link>
                </p>

            </form>
        </div>
    );
};

export default Login;


// import { useState, useContext } from "react";
// import { login } from "../../api/auth_api";
// import { AuthContext } from "../../context/AuthContext";
// import { Link, useNavigate } from "react-router-dom";
// import './AuthCss.css'

// const Login = () => {

//     const [form, setForm] = useState({
//         email: "",
//         password: ""
//     });

//     const { loginUser } = useContext(AuthContext);
//     const navigate = useNavigate();

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         try {
//             const res = await login(form);
//             loginUser(res.data);
//             navigate("/dashboard/products");

//         } catch (error) {
//             alert("Invalid credentials");
//         }
//     };

//     return (
//         <div className="login-container">
//             <form onSubmit={handleSubmit}>

//                 <h2>Login</h2>

//                 <input
//                     type="email"
//                     placeholder="Email"
//                     onChange={(e) =>
//                         setForm({ ...form, email: e.target.value })
//                     }
//                 />

//                 <input
//                     type="password"
//                     placeholder="Password"
//                     onChange={(e) =>
//                         setForm({ ...form, password: e.target.value })
//                     }
//                 />

//                 <button type="submit">Login</button>
//                 <p>
//                     Don't have an account? <Link to='/register'>Register </Link>
//                 </p>
//             </form>
//         </div>
//     );
// };

// export default Login;
