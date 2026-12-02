import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

const API_BASE_URL = 'https://optareach.com/api/v1';
const API_KEY = process.env.OPTAREACH_API_KEY;

if (!API_KEY) {
  throw new Error("Missing API Key. Please set 'OPTAREACH_API_KEY' in your environment variables.");
}

// Function to list prospect lists
async function listProspectLists(platform: string) {
  try {
    const response = await axios.get(`${API_BASE_URL}/platforms/${platform}/prospect-lists`, {
      headers: { 'x-api-key': API_KEY }
    });
    console.log('Prospect Lists:', response.data);
  } catch (error) {
    console.error('Error fetching prospect lists:', error);
  }
}

// Example usage with a specific platform
const platform = 'your-platform-here'; // replace with actual platform
listProspectLists(platform);