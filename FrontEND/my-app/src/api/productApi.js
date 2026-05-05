import axiosInstance from './axiosConfig'

export const getProductsApi = async(keyword = '') => {
    const response = await axiosInstance.get('/api/products', {
        params: keyword ? { keyword } : {},
    })

    return response.data ?.data || response.data || []
}

export const getProductByIdApi = async(id) => {
    const response = await axiosInstance.get(`/api/products/${id}`)
    return response.data ?.data || response.data
}

export const createProductApi = async(payload) => {
    const response = await axiosInstance.post('/api/admin/products', payload)
    return response.data ?.data || response.data
}

export const updateProductApi = async(id, payload) => {
    const response = await axiosInstance.put(`/api/admin/products/${id}`, payload)
    return response.data ?.data || response.data
}

export const deleteProductApi = async(id) => {
    const response = await axiosInstance.delete(`/api/admin/products/${id}`)
    return response.data ?.data || response.data
}