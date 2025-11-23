import axios from 'axios';

const API_URL = 'https://diabetes-prediction-backend-vtpb.onrender.com';

export const predictDiabetes = async (data) => {
    try {
        const response = await axios.post(`${API_URL}/predict`, data);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : new Error('Network Error');
    }
};
