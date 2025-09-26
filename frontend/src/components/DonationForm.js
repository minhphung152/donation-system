import React, { useState } from 'react';

/**
 * @param {Object} props
 * @param {Function} props.onSubmit - Callback function when form is submitted
 * @param {Object} props.initialData - Initial form data
 * @param {Function} props.onCancel - Callback function when edit is cancelled
 * @param {boolean} props.isEditing - Whether the form is in edit mode 
 */
const DonationForm = ({ onSubmit, initialData = null, onCancel = null, isEditing = false }) => {
    const [formData, setFormData] = useState({
        donorName: initialData?.donorName || '',
        donationType: initialData?.donationType || '',
        quantity: initialData?.quantity || '',
        date: initialData?.date || ''
    });

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // Handle input changes and update form state
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (error) setError('');
    };

    // Form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        if (!formData.donorName.trim() || !formData.donationType || !formData.quantity || !formData.date) {
            setError('All fields are required');
            setIsLoading(false);
            return;
        }

        if (parseFloat(formData.quantity) <= 0) {
            setError('Quantity must be a positive number');
            setIsLoading(false);
            return;
        }

        try {
            // Submit form date
            await onSubmit({
                ...formData,
                donorName: formData.donorName.trim(),
                quantity: parseFloat(formData.quantity)
            });
            
            // Reset form if not editing
            if (!isEditing) {
                setFormData({
                    donorName: '',
                    donationType: '',
                    quantity: '',
                    date: ''
                });
            }
        } catch (error) {
            setError(error.message || 'Failed to save donation');
        } finally {
            setIsLoading(false);
        }
    };

    // Handle cancel button click
    const handleCancel = () => {
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <div className="donation-form">
            <h2>{isEditing ? "Edit Donation" : "Add New Donation"}</h2>

            {error && <div className="error-message">{error}</div>}

            <form onSubmit={handleSubmit}>
                {/* Donor Name Input */}
                <div className="form-group">
                    <label htmlFor="donorName">Name:</label>
                    <input 
                        type="text"
                        id="donorName"
                        name="donorName"
                        value={formData.donorName}
                        onChange={handleInputChange}
                        required
                        disabled={isLoading}
                    />
                </div>

                {/* Donation Type */}
                <div className="form-group">
                    <label htmlFor="donationType">Donation Type:</label>
                    <select
                        id="donationType"
                        name="donationType"
                        onChange={handleInputChange}
                        required
                        disabled={isLoading}
                    >
                        <option value="">Select donation type</option>
                        <option value="money">Money</option>
                        <option value="food">Food</option>
                        <option value="clothing">Clothing</option>
                        <option value="other">Other</option>
                    </select>
                </div>

                {/* Quantity */}
                <div className="form-group">
                    <label htmlFor="quantity">Quantity:</label>
                    <input 
                        type="number"
                        id="quantity"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        min="0.01"
                        step="0.01"
                        required
                        disabled={isLoading}
                    />
                </div>

                {/* Date Input */}
                <div className="form-group">
                    <label htmlFor="date">Date:</label>
                    <input 
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleInputChange}
                        required
                        disabled={isLoading}
                    />
                </div>

                {/* Form Buttons */}
                <div className="form-buttons">
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="submit-btn"
                    >
                        {isLoading ? "Saving..." : (isEditing ? "Update Donation" : "Add Donation")}
                    </button>

                    {isEditing && (
                        <button
                            type="button"
                            onClick={handleCancel}
                            disabled={isLoading}
                            className="cancel-btn"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default DonationForm;