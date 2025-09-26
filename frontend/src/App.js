import React, { useState, useEffect } from 'react';
import DonationForm from './components/DonationForm';
import DonationList from './components/DonationList';
import { getDonations, createDonation, updateDonation, deleteDonation } from './services/api';
import './App.css';

function App() {
  const [donations, setDonations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingDonation, setEditingDonation] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  // Load donations from the API
  useEffect(() => {
    loadDonations();
  }, []);

  // Fetch all donations from backend
  const loadDonations = async () => {
    try {
      setIsLoading(true);
      setError('');
      const donationsData = await getDonations();
      // Sort donation by creation date
      const sortedDonations = donationsData.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setDonations(sortedDonations);
    } catch (error) {
      console.error('Error loading donations:', error);
      setError('Failed to load donations.');
    } finally {
      setIsLoading(false);
    }
  };

  /** 
   * Create a new donation
   * @param {Object} donationData
   */
  const handleCreateDonation = async (donationData) => {
    try {
      const newDonation = await createDonation(donationData);
      // Add new donation to the beginning of the list
      setDonations(prev => [newDonation, ...prev]);
      setError('');
    } catch (error) {
      console.error('Error creating donation:', error);
      throw error;
    }
  };

  /** 
   * Handle starting the edit process for a donation
   * @param {Object} donation
   */
  const handleEditDonation = (donation) => {
    setEditingDonation(donation);
    setIsEditing(true);
  };

  /**
   * Handle updating an existing donation
   * @param {Object} donationData - The updated donation data from the form
   */
  const handleUpdateDonation = async (donationData) => {
    try {
      const updatedDonation = await updateDonation(editingDonation.id, donationData);
      setDonations(prev => 
        prev.map(donation => 
          donation.id === editingDonation.id ? updatedDonation : donation
        )
      );
      // Exit edit mode
      setEditingDonation(null);
      setIsEditing(false);
      setError('');
    } catch (error) {
      console.error('Error updating donation:', error);
      throw error;
    }
  };

  // Handle canceling the edit process
  const handleCancelEdit = () => {
    setEditingDonation(null);
    setIsEditing(false);
  };

  /**
   * Handle deleting a donation
   * @param {string} donationID - The ID of the donation to delete
   */
  const handleDeleteDonation = async (donationID) => {
    try {
      await deleteDonation(donationID);
      // Remove the donation from the state
      setDonations(prev => prev.filter(donation => donation.id !== donationID));
      setError('');
    } catch (error) {
      console.error('Error deleting donation:', error);
      setError('Failed to delete donation.');
    }
  };

  return (
    <div className="app-header">
      <h1>Donation Management System</h1>

      <main className="main-content">
        {error && (
          <div className="global-error">
            {error}
            <button onClick={loadDonations} className="retry-button">Retry</button>
          </div>
        )}

        {/* Donation From */}
        <section className="form-section">
          <DonationForm
            onSubmit={isEditing ? handleUpdateDonation : handleCreateDonation}
            initialData={editingDonation}
            onCancel={handleCancelEdit}
            isEditing={isEditing}
          />
        </section>

        {/* Donation List */}
        <section className="list-section">
          <DonationList 
            donations={donations}
            onEdit={handleEditDonation}
            onDelete={handleDeleteDonation}
            isLoading={isLoading}
          />
        </section>
      </main>
    </div>
  );
}

export default App;