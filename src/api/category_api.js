import api from "./axios"

export const getCategory = ()=>{
    return api.get('/categories')
}

export const createCategory = (data)=>{
    return api.post('/categories', data)
}

export const deleteCategory = (id) => {
    return api.delete(`/categories/${id}`)
}