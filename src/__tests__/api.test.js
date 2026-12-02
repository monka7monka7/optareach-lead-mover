"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const dotenv_1 = __importDefault(require("dotenv"));
// Load environment variables
dotenv_1.default.config();
const API_BASE_URL = 'https://optareach.com/api/v1';
jest.mock('axios');
// Correctly typed mock
const mockedAxios = axios_1.default;
describe('OptaReach API', () => {
    test('fetch prospect lists', () => __awaiter(void 0, void 0, void 0, function* () {
        mockedAxios.get.mockImplementationOnce(() => Promise.resolve({ data: { status: 200 } }));
        const response = yield axios_1.default.get(`${API_BASE_URL}/platforms/{platform}/prospect-lists`, {
            headers: { 'x-api-key': process.env.OPTAREACH_API_KEY }
        });
        expect(response.data.status).toBe(200);
    }));
});
