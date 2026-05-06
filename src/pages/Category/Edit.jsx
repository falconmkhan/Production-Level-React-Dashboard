import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CategoryForm from "../../components/CategoryForm";
import { getCategory, updateCategory, getSingleCategory } from "../../api/category_api";
// import { getCategory } from "../../api/category_api";

const EditCategory = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [categories, setCategories] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {

        // getSingleCategory(id)
        //     .then(res => {
        //         const c = res.data.data;

        //         setCategories({
        //             ...c
        //         });
        //     })
        //     .catch(err => console.error(err));

        getCategory()
            .then(res => setCategories(res.data?.data));

    }, [id]);

    const handleSubmit = async (formData) => {
        try {
            setLoading(true);
            await updateCategory(id, formData);
            navigate("/category");
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    if (!categories) return <p>Loading...</p>;

    return (
        <CategoryForm
            initialData={categories}
            onSubmit={handleSubmit}
            loading={loading}
        />
    );
};

export default EditCategory;
