const express = require('express')
const { v4: uuidv4 } = require('uuid')
const { readDonations, writeDonations } = require('../utils/fileUtils');

const router = express.Router();

/**
 * GET /api/donations
 * Retrieve all donations
 */
router.get('/', async (req, res) => {
    try {
        const donations = await readDonations();
        res.json(donations);
    } catch (error) {
        console.error('Error fetching donations:', error);
        res.status(500).json({ error: 'Failed to fetch donations' });
    }
});

/**
 * POST /api/donations
 * Create a new donation
 * { donorName, donationType, quantity, date }
 */
router.post('/', async (req, res) => {
    try {
        const { donorName, donationType, quantity, date } = req.body;

        // Validate donation type
        if (!donorName || !donationType || !quantity || !date) {
            return res.status(400).json({
                error: 'Missing required fields',
            });
        }

        // Validate quantity
        if (isNaN(quantity) || parseFloat(quantity) <= 0) {
            return res.status(400).json({
                error: 'Quantity must be a positive number',
            });
        }

        // Validate donation type
        const validTypes = ['money', 'food', 'clothing', 'other'];
        if (!validTypes.includes(donationType.toLowerCase())) {
            return res.status(400).json({
                error: 'Invalid donation type'
            });
        }

        // Create new donation object
        const newDonation = {
            id: uuidv4(),
            donorName: donorName.trim(),
            donationType: donationType.toLowerCase(),
            quantity: parseFloat(quantity),
            date: date,
            createdAt: new Date().toISOString(),
        };

        // Read current donations, add new one, and save
        const donations = await readDonations();
        donations.push(newDonation);

        const success = await writeDonations(donations);
        if (!success) {
            return res.status(500).json({ error: 'Failed to save donation' });
        }

        res.status(201).json(newDonation);
    } catch (error) {
        console.error('Error creating donations:', error);
        res.status(500).json({ error: 'Failed to create donation' });
    }
});

/**
 * PUT /api/donations/:id
 * Update an existing donation
 */
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { donorName, donationType, quantity, date } = req.body;

        // Validate required fields
        if (!donorName || !donationType || !quantity || !date) {
            return res.status(400).json({
                error: 'Missing required fields',
            });
        }

        // Validate donation type
        const validTypes = ['money', 'food', 'clothing', 'other'];
        if (!validTypes.includes(donationType.toLowerCase())) {
            return res.status(400).json({
                error: 'Invalid donation type',
            });
        }

        // Validate quantity
        if (isNaN(quantity) || parseFloat(quantity) <= 0) {
            return res.status(400).json({
                error: 'Quantity must be a positive number',
            });
        }

        const donations = await readDonations();
        const donationIndex = donations.findIndex(donation => donation.id === id);

        if (donationIndex === -1) {
            return res.status(404).json({ error: 'Donation not found' });
        }

        // Update the donation while preserving id and createdAt
        donations[donationIndex] = {
            ...donations[donationIndex],
            donorName: donorName.trim(),
            donationType: donationType.toLowerCase(),
            quantity: parseFloat(quantity),
            date: date,
            updatedAt: new Date().toISOString()
        };

        const success = await writeDonations(donations);
        if (!success) {
            return res.status(500).json({ error: 'Failed to update donation' });
        }

        res.json(donations[donationIndex]);
    } catch (error) {
        console.error('Error updating donation:', error);
        res.status(500).json({ error: 'Failed to update donation' });
    }
});

/**
 * DELETE /api/donations/:id
 * Delete a donation by ID
 */
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const donations = await readDonations();
        const donationIndex = donations.findIndex(donation => donation.id === id);

        if (donationIndex === -1) {
            return res.status(404).json({ error: 'Donation not found' });
        }

        // Remove the donation from array
        donations.splice(donationIndex, 1);

        const success = await writeDonations(donations);
        if (!success) {
            return res.status(500).json({ error: 'Failed to delete donation' });
        }

        res.status(204).send();
    } catch (error) {
        console.error('Error deleting donation:', error);
        res.status(500).json({ error: 'Failed to delete donation' });
    }
});

module.exports = router;