import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../../components/ProductForm";
import { updateProducts, getSingleProduct } from "../../api/product_api";
import { getCategory } from "../../api/category_api";

const EditProduct = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        getSingleProduct(id)
            .then(res => {
                const p = res.data.data;

                setProduct({
                    ...p,
                    category_id: p.category?.id || ""
                });
            })
            .catch(err => console.error(err));

        getCategory()
            .then(res => setCategories(res.data.data));

    }, [id]);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await updateProducts(id, formData);
            navigate("/products");
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    if (!product) return <p>Loading...</p>;

    return (
        <ProductForm
            initialData={product}
            categories={categories}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default EditProduct;
