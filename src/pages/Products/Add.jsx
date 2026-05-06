import { useState, useEffect } from "react";
import ProductForm from "../../components/ProductForm";
import { createProducts } from "../../api/product_api";
import { getCategory } from "../../api/category_api";
import { useNavigate } from "react-router-dom";

const CreateProduct = () => {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getCategory().then(res => setCategories(res.data.data));
    }, []);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await createProducts(formData);
            navigate("/products");
        } catch (err) {
            if (err.response?.status == 422) {
                console.log("Validation Errors:", err.response.data.errors);
            }
            else {
                console.log(err);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <ProductForm
            categories={categories}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default CreateProduct;
