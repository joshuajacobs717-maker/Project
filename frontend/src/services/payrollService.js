import api from './api';

export const getPayroll = async () => {
    const response = await api.get('/payroll');
    return response.data;
}
