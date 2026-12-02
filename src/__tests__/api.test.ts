import axios from 'axios';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const API_BASE_URL = 'https://optareach.com/api/v1';

jest.mock('axios');

// Correctly typed mock
const mockedAxios = axios as jest.Mocked<typeof axios>;


describe('OptaReach API', () => {
  test('fetch prospect lists', async () => {
    mockedAxios.get.mockImplementationOnce(() => Promise.resolve({ data: { status: 200 } }));

    const response = await axios.get(`${API_BASE_URL}/platforms/{platform}/prospect-lists`, {
      headers: { 'x-api-key': process.env.OPTAREACH_API_KEY }
    });
    expect(response.data.status).toBe(200);
  });
});
