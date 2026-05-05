import axiosInstance from './axiosConfig'

export const getCategoriesApi = async() => {
    const response = await axiosInstance.get('/api/categories')
    return response.data ?.data || response.data || []
}