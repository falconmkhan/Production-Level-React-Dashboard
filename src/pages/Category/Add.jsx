import { useState, useEffect } from "react";
import CategoryForm from "../../components/CategoryForm";
import { createCategory } from "../../api/category_api";
import { getCategory } from "../../api/category_api";
import { useNavigate } from "react-router-dom";

const CreateCategory = () => {

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getCategory().then(res => setCategories(res.data.data));
    }, []);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await createCategory(formData);
            navigate("/category");
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <CategoryForm
            categories={categories}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default CreateCategory;
