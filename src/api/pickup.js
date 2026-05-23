import api from './axios'

export const acceptDonation = (donationId) =>
  api.post(`/pickup/${donationId}/accept`)
export const updatePickupStatus = (pickupId, status) =>
  api.put(`/pickup/${pickupId}/status?status=${status}`)
export const getMyPickups = () => api.get('/pickup/my')