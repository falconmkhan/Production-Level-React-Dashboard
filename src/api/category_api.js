import api from "./axios"

export const getCategory = ()=>{
    return api.get('/categories')
}

export const getSingleCategory = (id) => {
    return api.get(`/categories/${id}`);
}


export const createCategory = (data)=>{
    return api.post('/categories', data)
}

export const updateCategory = (id, data) => {
    return api.post(`/categories/${id}?_method=PUT`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
}


export const deleteCategory = (id) => {
    return api.delete(`/categories/${id}`)
}