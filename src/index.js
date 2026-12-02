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
dotenv_1.default.config();
const API_BASE_URL = 'https://optareach.com/api/v1';
const API_KEY = process.env.OPTAREACH_API_KEY;
if (!API_KEY) {
    throw new Error("Missing API Key. Please set 'OPTAREACH_API_KEY' in your environment variables.");
}
// Function to list prospect lists
function listProspectLists(platform) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const response = yield axios_1.default.get(`${API_BASE_URL}/platforms/${platform}/prospect-lists`, {
                headers: { 'x-api-key': API_KEY }
            });
            console.log('Prospect Lists:', response.data);
        }
        catch (error) {
            console.error('Error fetching prospect lists:', error);
        }
    });
}
// Example usage with a specific platform
const platform = 'your-platform-here'; // replace with actual platform
listProspectLists(platform);
