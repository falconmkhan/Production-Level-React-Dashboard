import { useEffect, useState } from "react";

const CategoryForm = ({ initialData = null, categories = [], onSubmit, loading }) => {

    const [form, setForm] = useState({
        categoryname: "",
        categorydescr: "",
        categoryimage: null
    });

    const [preview, setPreview] = useState(null);

    useEffect(() => {
        if (initialData) {
            setForm({
                categoryname: initialData.categoryname || "",
                categorydescr: initialData.categorydescr || "",
                categoryimage: null
            });

            setPreview(initialData.categoryimage);
        }
    }, [initialData]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        setForm({ ...form, categoryimage: file });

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

                <h2>{initialData ? "Edit Category" : "Add Category"}</h2>

                <div className="form-grid">

                    <div className="form-group">
                        <label>Cayegory Name</label>
                        <input
                            type="text"
                            name="categoryname"
                            value={form.categoryname}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group full">
                        <label>Description</label>
                        <textarea
                            name="categorydescr"
                            value={form.categorydescr}
                            onChange={handleChange}
                        />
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
                    {loading ? "Saving..." : "Save Category"}
                </button>

            </form>
        </div>
    );
};

export default CategoryForm;
