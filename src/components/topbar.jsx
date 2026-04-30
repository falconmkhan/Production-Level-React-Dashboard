import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

const Topbar = () => {
    const { user, logout  } = useContext(AuthContext)

    return (
        <>
            <nav className="pl-3 navbar col-lg-12 col-12 p-0 fixed-top d-flex flex-row">

                <div className="text-center navbar-brand-wrapper d-flex align-items-center justify-content-center">

                    <a className="navbar-brand brand-logo mr-5 font-weight-bold" href="index.html"><img src="assets/images/logo.png"
                        className="mr-2" alt="logo" />React Dashboard</a>

                    <a className="navbar-brand brand-logo-mini font-weight-bold " href="index.html"><img src="assets/images/logo.png"
                        alt="logo" /></a>
                </div>

                <div className="navbar-menu-wrapper d-flex align-items-center justify-content-end">

                    <ul className="navbar-nav navbar-nav-right">

                        <li className="nav-item nav-profile">
                            <a className="nav-link " href="#">
                                <img src="assets/images/user.jpg" className="shadow-sm d-none d-md-block" alt="profile" />
                            </a>
                        </li>

                        <li className="nav-item d-none d-lg-flex dropdown">
                            <a className="nav-link" href="" data-toggle="dropdown">
                                <i className="fa fa-ellipsis-h " id="profileDropdown"></i>
                            </a>
                            <div className="dropdown-menu dropdown-menu-right navbar-dropdown" aria-labelledby="profileDropdown">
                                <a className="dropdown-item">
                                    <i className="fa fa-cog text-primary"></i>
                                    Settings
                                </a>
                                {!user ?
                                (
                                <a className="dropdown-item">
                                    Hello
                                </a>
                                ): (
                                    
                                <a className="dropdown-item" onClick={logout}>
                                    <i className="fa fa-sign-out text-primary"></i>
                                    Logout
                                </a>
                                )}
                            </div>
                        </li>

                    </ul>

                    <button className="navbar-toggler navbar-toggler-right d-lg-none align-self-center" type="button"
                        data-toggle="offcanvas">
                        <i className="fa fa-bars"></i>
                    </button>
                </div>
            </nav>
        </>
    )
}

export default Topbar