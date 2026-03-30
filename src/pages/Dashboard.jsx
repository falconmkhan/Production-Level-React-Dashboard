const Dashboard = () => {
    return (
        <>

            <div className="content-wrapper">

                <div className="row">
                    <div className="col-md-12 grid-margin">
                        <div className="row">
                            <div className="col-12 col-xl-8 mb-4 mb-xl-0">
                                <h4 className="font-weight-bold">Report</h4>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-md-12 grid-margin transparent">

                        <div className="row">
                            <div className="col-md-6 mb-4 stretch-card transparent">
                                <div className="card card-tale">
                                    <div className="card-body">
                                        <h3 className="mb-4">Product Count</h3>
                                        <p className="fs-30 mb-2">0</p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 mb-4 stretch-card transparent">
                                <div className="card card-dark-blue">
                                    <div className="card-body">
                                        <h3 className="mb-4">Employee Count</h3>
                                        <p className="fs-30 mb-2">0</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row">
                            <div className="col-md-6 mb-4 mb-lg-0 stretch-card transparent">
                                <div className="card card-light-blue">
                                    <div className="card-body">
                                        <h3 className="mb-4">Category Count</h3>
                                        <p className="fs-30 mb-2">0</p>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-6 stretch-card transparent">
                                <div className="card card-light-danger">
                                    <div className="card-body">
                                        <h3 className="mb-4">Order Count</h3>
                                        <p className="fs-30 mb-2">0</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

                <div className="row">
                    <div className="col-12 grid-margin stretch-card">
                        <div className="card">
                            <div className="card-body">

                                <p className="card-title mb-0">Top Products</p>

                                <div className="table-responsive">
                                    <table className="table table-striped table-borderless">
                                        <thead>
                                            <tr>
                                                <th>Product</th>
                                                <th>Price</th>
                                                <th>Barcode</th>
                                                <th>Status</th>
                                                <th>Action</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            <tr>
                                                <td>ThinkPad Laptop</td>
                                                <td className="font-weight-bold">$362</td>
                                                <td>Barcode here</td>

                                                <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        Available
                                                    </div>
                                                </td>

                                                <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        <i className="fa fa-eye fs-29 mr-2"></i>
                                                        View
                                                    </div>
                                                </td>

                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

            </div>


        </>
    )
}

export default Dashboard