import api from './axios'

export const createDonation = (data) => api.post('/donations', data)
export const getAllDonations = () => api.get('/donations')
export const getMyDonations = () => api.get('/donations/my')
export const getDonationById = (id) => api.get(`/donations/${id}`)
export const updateDonationStatus = (id, status) =>
  api.put(`/donations/${id}/status?status=${status}`)
export const deleteDonation = (id) => api.delete(`/donations/${id}`)