import axios from 'axios';

const api = 'http://localhost:8081';

export default {
  getFlags: () => axios.get(`${api}/flags`),
  getFlag: (name) => axios.get(`${api}/flags/${name}`),
  toggleFlag: (name) => axios.put(`${api}/flags/${name}/toggle`),
  createFlag: (name) => axios.post(`${api}/flags`, { name }),
  deleteFlag: (name) => axios.delete(`${api}/flags/${name}`)
};
