const fs = require('fs').promises;
const path = require('path')

const DONATIONS_FILE = path.join(__dirname, '../data/donations.json');

/**
 * Read donations from JSON file
 * Returns empty array if file doesn't exist or is corrupted
 */
const readDonations = async () => {
    try {
        const data = await fs.readFile(DONATIONS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

/** 
 * Write donations to JSON file
 * Creates the file if it doesn't exist
 */
const writeDonations = async (donations) => {
    try {
        await fs.writeFile(DONATIONS_FILE, JSON.stringify(donations, null, 2));
        return true;
    } catch (error) {
        console.log('Error writing donations file:', error);
        return false;
    }
};

module.exports = {
    readDonations,
    writeDonations
};