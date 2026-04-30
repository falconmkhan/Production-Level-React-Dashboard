import { useEffect, useState } from "react"
import { deleteProducts, getProducts } from "../../api/product_api"
import { Link } from "react-router-dom"

const Products = () => {

    const [products, setProducts] = useState([])
    const [meta, setMeta] = useState({
        current_page: 1,
        last_page: null
    })
    const [page, setPage] = useState(1)

    const top_row = {
        display: "flex",
        justifyContent: "space-between",
        padding: '10px'

    }

    const fetchProducts = async () => {
        try {
            const res = await getProducts(page)
            console.log(res.data)
            setProducts(res.data?.data || []) // actual array
            setMeta(res.data?.meta || {
                curreny_page: 1,
                last_page: null
            }) // pagination
        } catch (e) {
            console.log(e)
        }
    }

    const DeleteProduct = async (id)=>{
        if(!confirm("Are You sure?")) return;

        await deleteProducts(id)
        // refresh list
        fetchProducts()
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

                            <div style={top_row}>
                                <p className="card-title mb-0">All Products</p>
                                <Link to="/products/add">
                                <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                    <i className="fa fa-add fs-29 mr-2"></i>
                                    Add Product
                                </div>
                                </Link>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-striped table-borderless">
                                    <thead>
                                        <tr>
                                            <th>No</th>
                                            <th>Product</th>
                                            <th>Price</th>
                                            <th>Category</th>
                                            <th>Image</th>
                                            <th>Edit</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {Array.isArray(products) && products.map((item) => (

                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.productname}</td>
                                                <td>{item.productprice}</td>
                                                <td>{item.category?.categoryname}</td>
                                                {/* <td>{item.productdescr?.split(" ").slice(0, 10).join(" ")}...</td> */}
                                                <td><img src={item.productimage} className="product_image" /></td>

                                                {/* <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        Available
                                                    </div>
                                                </td> */}

                                                <td className="font-weight-medium">
                                                    <Link to={`/products/edit/${item.id}`}>
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        <i className="fa fa-pen-to-square fs-29 mr-2"></i>
                                                        Edit
                                                    </div>
                                                    </Link>
                                                </td>
                                                <td className="font-weight-medium">
                                                    <button className="badge badge-danger" onClick={()=> DeleteProduct(item.id)} style={{ border: '0px'}}>
                                                        <i className="fa fa-trash fs-29 mr-2"></i>
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}
                                    </tbody>
                                </table>
                                <div className="d-flex justify-content-between m-4">
                                    <button className="btn  btn-sm btn-primary"
                                        disabled={page <= 1}
                                        onClick={() => setPage(page - 1)}
                                    >
                                        Prev
                                    </button>

                                    {/* <span>{meta.current_page || page} </span> */}

                                    <button className="btn  btn-sm btn-success"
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