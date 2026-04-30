import { useEffect, useState } from "react";

const ProductForm = ({ initialData = null, categories = [], onSubmit, loading }) => {

    const [form, setForm] = useState({
        productname: "",
        productdescr: "",
        productprice: "",
        category_id: "",
        productimage: null
    });

    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (initialData) {
            setForm({
                productname: initialData.productname || "",
                productdescr: initialData.productdescr || "",
                productprice: initialData.productprice || "",
                category_id: initialData.category_id || "",
                productimage: null
            });

            setPreview(initialData.productimage);
        }
    }, [initialData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setForm({ ...form, productimage: file });

        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const formData = new FormData();

        Object.keys(form).forEach((key) => {
            if (form[key] !== null) {
                formData.append(key, form[key]);
            }
        });

        onSubmit(formData);
    };

    return (
        <div className="product-form-container">
            <form onSubmit={handleSubmit} className="product-form">

                <h2>{initialData ? "Edit Product" : "Add Product"}</h2>

                <div className="form-grid">

                    <div className="form-group">
                        <label>Product Name</label>
                        <input
                            type="text"
                            name="productname"
                            value={form.productname}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Price</label>
                        <input
                            type="number"
                            name="productprice"
                            value={form.productprice}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group full">
                        <label>Description</label>
                        <textarea
                            name="productdescr"
                            value={form.productdescr}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            name="category_id"
                            value={form.category_id}
                            onChange={handleChange}
                        >
                            <option value="">Select Category</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.categoryname}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Image</label>
                        <input type="file" onChange={handleFileChange} />
                    </div>

                    {preview && (
                        <div className="image-preview">
                            <img src={preview} alt="preview" />
                        </div>
                    )}

                </div>

                <button className="submit-btn" disabled={loading}>
                    {loading ? "Saving..." : "Save Product"}
                </button>

            </form>
        </div>
    );
};

export default ProductForm;
