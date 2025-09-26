import React, { useState } from 'react';

/**
 * Displays list of donations with edit/delete
 * @param {Object} props
 * @param {Array} props.donations - Array of donation objects
 * @param {Function} props.onEdit - Callback function when edit button is clicked
 * @param {Function} props.onDelete - Callback function when delete button is clicked
 * @param {boolean} props.isLoading - Loading state for the list
 */
const DonationList = ({ donations, onEdit, onDelete, isLoading }) => {
    // State for tracking which donation is being deleted
    const [deletingID, setDeletingID] = useState(null);

    // Delete button
    const handleDelete = async (donation) => {
        if (window.confirm(`Are you sure you want to delete the donation from ${donation.donorName}`)) {
            setDeletingID(donation.id);
            try {
                await onDelete(donation.id);
            } catch (error) {
                console.error('Error deleting donation:', error);
            } finally {
                setDeletingID(null);
            }
        }
    };

    // Format donation type for display
    const formatDonationType = (type) => {
        return type.charAt(0).toUpperCase() + type.slice(1);
    };

    // Format date for display
    const formatDate = (dateStr) => {
        const [year, month, day] = dateStr.split('-');
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    // Format quantity based on donation type
    const formatQuantity = (quantity, type) => {
        if (type === 'money') {
            return `$${quantity.toFixed(2)}`;
        }
        return quantity.toString();
    };

    if (isLoading) {
        return <div className="loading">Loading donations...</div>
    }

    if (!donations || donations.length === 0) {
        return (
            <div className="donation-list">
                <h2>Donation History</h2>
                <div className="no-donations">
                    <p>No donations yet.</p>
                    <p>Use the form above to add your first donation!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="donation-list">
            <h2>Donation History</h2>

            <div className="donations-table">
                <div className="table-header">
                    <div className="header-cell">Name</div>
                    <div className="header-cell">Type</div>
                    <div className="header-cell">Amount</div>
                    <div className="header-cell">Date</div>
                    <div className="header-cell">Actions</div>
                </div>

                {donations.map((donation) => (
                    <div key={donation.id} className="table-row">
                        <div className="table-cell donor-name">
                            {donation.donorName}
                        </div>

                        <div className="table-cell donation-type">
                            <span className={`type-badge type-${donation.donationType}`}>
                                {formatDonationType(donation.donationType)}
                            </span>
                        </div>

                        <div className="table-cell quantity">
                            {formatQuantity(donation.quantity, donation.donationType)}
                        </div>

                        <div className="table-cell date">
                            {formatDate(donation.date)}
                        </div>

                        <div className="table-cell actions">
                            <button
                                onClick={() => onEdit(donation)}
                                className="edit-btn"
                                disabled={deletingID === donation.id}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => handleDelete(donation)}
                                className="delete-btn"
                                disable={deletingID === donation.id}
                            >
                                {deletingID === donation.id ? 'Deleting...' : 'Delete'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DonationList;