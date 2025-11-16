import axios from 'axios';

const API_BASE_URL = 'http://172.16.50.219:3000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const sendEmergencyReport = (reportData) => {
  return api.post('/emergency/report', reportData);
};

export const getEmergencyContacts = () => {
  return api.get('/contacts');
};

export const sendSimpleReport = (reportData) => {
  return api.post('/simple/report', reportData);
};

export const getSimpleReports = () => {
  return api.get('/simple/reports');
};

export const sendDetailedReport = (reportData) => {
  return api.post('/detailed/report', reportData);
};