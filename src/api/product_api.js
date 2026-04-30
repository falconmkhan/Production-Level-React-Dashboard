import api from "./axios"

export const getProducts = (page = 1) => {
    return api.get(`/products?page=${page}`)
}

export const createProducts = (data) => {
    return api.post('/products', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
}

export const updateProducts = (id, data) => {
    return api.post(`/products/${id}?_method=PUT`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
}
export const getSingleProduct = (id) => {
    return api.get(`/products/${id}`);
}

export const deleteProducts = (id) => {
    return api.delete(`/products/${id}`)
}

