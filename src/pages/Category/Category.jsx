import { useEffect, useState } from "react"
import { deleteCategory, getCategory } from "../../api/category_api"
import { Link } from "react-router-dom"

const Category = () => {

    const [category, setCategory] = useState([])

    const top_row = {
        display: "flex",
        justifyContent: "space-between",
        padding: '10px'
    }

    const fetchcategory = async () => {
        try {
            const res = await getCategory()
            console.log(res.data)
            setCategory(res.data?.data || []) // actual array
        } catch (e) {
            console.log(e)
        }
    }

    const DeleteCategory = async (id)=>{
        if(!confirm("Are You sure?")) return;

        await deleteCategory(id)
        // refresh list
        fetchcategory()
    }


    useEffect(() => {
        fetchcategory()
    }, [])

    return (
        <>
            <div className="row">
                <div className="col-12 grid-margin stretch-card">
                    <div className="card">
                        <div className="card-body">

                            <div style={top_row}>
                                <p className="card-title mb-0">All Categories</p>
                                <Link to="/category/add">
                                <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                    <i className="fa fa-add fs-29 mr-2"></i>
                                    Add Category
                                </div>
                                </Link>
                            </div>

                            <div className="table-responsive">
                                <table className="table table-striped table-borderless">
                                    <thead>
                                        <tr>
                                            <th>No</th>
                                            <th>Category</th>
                                            <th>Description</th>
                                            <th>Image</th>
                                            <th>Edit</th>
                                            <th>Delete</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {Array.isArray(category) && category.map((item) => (

                                            <tr key={item.id}>
                                                <td>{item.id}</td>
                                                <td>{item.categoryname}</td>
                                                <td>{item.categorydescr?.split(" ").slice(0, 10).join(" ")}...</td>
                                                <td><img src={item.categoryimage} className="category_image" /></td>

                                                {/* <td className="font-weight-medium">
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        Available
                                                    </div>
                                                </td> */}

                                                <td className="font-weight-medium">
                                                    <Link to={`/category/edit/${item.id}`}>
                                                    <div className="badge badge-success" style={{ cursor: "pointer" }}>
                                                        <i className="fa fa-pen-to-square fs-29 mr-2"></i>
                                                        Edit
                                                    </div>
                                                    </Link>
                                                </td>
                                                <td className="font-weight-medium">
                                                    <button className="badge badge-danger" onClick={()=> DeleteCategory(item.id)} style={{ border: '0px'}}>
                                                        <i className="fa fa-trash fs-29 mr-2"></i>
                                                        Delete
                                                    </button>
                                                </td>

                                            </tr>

                                        ))}
                                    </tbody>
                                </table>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}


export default Category