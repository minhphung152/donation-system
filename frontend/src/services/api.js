import axios from 'axios';

const API_BASE_URL = 'api/donations';

// API service for donation management

/**
 * Get all donations from the server
 * @returns {Promise<Array>} Array of donation objects
 */
export const getDonations = async () => {
    try {
        const repsonse = await axios.get(API_BASE_URL);
        return repsonse.data;
    } catch (error) {
        console.error('Error fetching donations:', error);
        throw new Error('Failed to fetch donations');
    }
};

/**
 * Create a new donation
 * @param {Object} donationData - The donation data to create
 * @param {string} donationData.donorName - Name of the donor
 * @param {string} donationData.donationType - Type of donation
 * @param {number} donationData.quantity -- Quantity or amount donated
 * @param {string} donationData.date - Date of donation (YYYY-MM-DD)
 * @returns {Promise<Object>} Created donation object
 */
export const createDonation = async (donationData) => {
    try {
        const response = await axios.post(API_BASE_URL, donationData);
        return response.data;
    } catch (error) {
        console.error('Error creating donation:', error);
        throw new Error(error.response?.data?.error || 'Failed to create donation');
    }
};

/**
 * Update an existing donation
 * @param {string} id - Donation ID to update
 * @param {Object} donationData - Updated donation data
 * @returns {Promise<Object>} Updated donation object
 */
export const updateDonation = async (id, donationData) => {
    try {
        const response = await axios.put(`${API_BASE_URL}/${id}`, donationData);
        return response.data;
    } catch (error) {
        console.error('Error updating donation:', error);
        throw new Error(error.repsonse?.data?.error || 'Failed to update donation');
    }
};

/**
 * Delete a donation ID
 * @param {string} id - Donation ID to delete
 * @returns {Promise<voii>}
 */
export const deleteDonation = async (id) => {
    try {
        await axios.delete(`${API_BASE_URL}/${id}`);
    } catch (error) {
        console.error('Error deleting donation:', error);
        throw new Error(error.response?.data?.error || 'Failed to delete donation');
    }
};