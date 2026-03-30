import { useEffect, useState } from "react"
import { getProducts } from "../../api/product_api"

const Products = () => {

    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: null
    })
    const [page, setPage] = useState(1)

    const fetchProducts = async () => {
        try {
            const res = await getProducts(page)
            console.log(res.data)
            // setProducts(res.data?.data)
            // setMeta(res.data?.meta) 
            setProducts(res.data?.data || []) // actual array
            setMeta(res.data?.data || {
                curreny_page: 1,
                last_page: null
            }) // pagination
        } catch (e) {
            console.log(e)
        }
    }


    useEffect(() => {
        fetchProducts()
    }, [page])

    return (
        <>
            <div className="row">
                <div className="col-12 grid-margin stretch-card">
                    <div className="card">
                        <div className="card-body">

                            <p className="card-title mb-0">All Products</p>

                            <div className="table-responsive">
                                <table className="table table-striped table-borderless">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Category</th>
                                            <th>Description</th>
                                            <th>Action</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {Array.isArray(products) && products.map((item) => (

                                            <tr key={item.id}>
                                                <td>{item.productname}</td>
                                                <td className="font-weight-bold">${item.productprice}</td>
                                                <td>{item.category?.categoryname}</td>
                                                <td>{item.productdescr?.split(" ").slice(0, 10).join(" ")}...</td>


                                                {/* <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        Available
                                                    </div>
                                                </td> */}

                                                <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        <i className="fa fa-eye fs-29 mr-2"></i>
                                                        View
                                                    </div>
                                                </td>

                                            </tr>

                                        ))}
                                    </tbody>
                                </table>
                                <div>
                                    {/* <button
                                            // disabled={page === 1}
                                            disabled={page<=1}
                                            onClick={() => setPage(page - 1)}
                                        >
                                            Prev
                                        </button>

                                        <span> Page {meta.current_page} </span>

                                        <button
                                            // disabled={page === meta.last_page}
                                            disabled={meta.last_page !== null &&  page >= meta.last_page}
                                            onClick={() => setPage(page + 1)}
                                        >
                                            Next
                                        </button> */}
                                    <button
                                        disabled={page <= 1}
                                        onClick={() => setPage(page - 1)}
                                    >
                                        Prev
                                    </button>

                                    <span> Page {meta.current_page || page} </span>

                                    <button
                                        disabled={meta.last_page !== null && page >= meta.last_page}
                                        onClick={() => setPage(page + 1)}
                                    >
                                        Next
                                    </button>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Products