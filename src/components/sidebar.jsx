import { Link, Outlet } from "react-router-dom"

const Sidebar = () => {
    return (
        <>
            <div className="container-fluid page-body-wrapper">

                <div className="theme-setting-wrapper">
                    <div id="settings-trigger">
                        <i className="fa fa-cog" style={{ cursor: "pointer" }}></i>
                    </div>

                    <div id="theme-settings" className="settings-panel">
                        <i className="settings-close fa fa-close"></i>

                        <p className="settings-heading">SIDEBAR SKINS</p>

                        <div className="sidebar-bg-options selected" id="sidebar-light-theme">
                            <div className="img-ss rounded-circle bg-light border mr-3"></div>
                            Light
                        </div>

                        <div className="sidebar-bg-options" id="sidebar-dark-theme">
                            <div className="img-ss rounded-circle bg-dark border mr-3"></div>
                            Dark
                        </div>

                        <p className="settings-heading mt-2">HEADER SKINS</p>

                        <div className="color-tiles mx-0 px-4">
                            <div className="tiles success"></div>
                            <div className="tiles warning"></div>
                            <div className="tiles danger"></div>
                            <div className="tiles info"></div>
                            <div className="tiles dark"></div>
                            <div className="tiles default"></div>
                        </div>
                    </div>
                </div>

                <nav className="sidebar sidebar-offcanvas" id="sidebar">
                    <ul className="nav">

                        <li className="nav-item">
                            <Link to="/" className="nav-link">
                                <i className="fas fa-tachometer-alt menu-icon"></i>
                                <span className="menu-title">Dashboard</span>
                            </Link>
                        </li>


                        <li className="nav-item">
                            <Link to="/products" className="nav-link">
                                <i className="fas fa-boxes menu-icon"></i>
                                <span className="menu-title">Products</span>
                            </Link>
                        </li>


                        <li className="nav-item">
                            <Link to="" className="nav-link">
                                <i className="fas fa-th-large menu-icon"></i>
                                <span className="menu-title">Category</span>
                            </Link>
                        </li>
                        

                    </ul>
                </nav>

                <div className="main-panel">

                    {<Outlet />}

                </div>

            </div>
        </>
    )
}

export default Sidebar