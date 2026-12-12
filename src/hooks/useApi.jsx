import { useState, useCallback } from 'react';
import api from '../services/api';

function getErrorMessage(error, fallback) {
  return error.response?.data?.message ||
    (error.code === 'API_CONFIG_ERROR' ? error.message : fallback);
}

export function useApi(endpoint) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async (customPath = '') => {
    setLoading(true);
    setError(null);
    try {
      const url = customPath ? `${endpoint}/${customPath}` : endpoint;
      const res = await api.get(url);
      setData(res.data);
      return res.data;
    } catch (err) {
      const msg = getErrorMessage(err, 'Erro ao obter os dados.');
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const getById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get(`${endpoint}/${id}`);
      setData(res.data);
      return res.data;
    } catch (err) {
      const msg = getErrorMessage(err, 'Erro ao obter o registro.');
      setError(msg);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const create = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.post(endpoint, payload);
      setData((prev) => (Array.isArray(prev) ? [...prev, res.data] : res.data));
      return { success: true, data: res.data };
    } catch (err) {
      const msg = getErrorMessage(err, 'Erro ao criar o registro.');
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const update = async (id, payload) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.put(`${endpoint}/${id}`, payload);
      setData((prev) =>
        Array.isArray(prev)
          ? prev.map((item) => (item.id === id ? res.data : item))
          : res.data
      );
      return { success: true, data: res.data };
    } catch (err) {
      const msg = getErrorMessage(err, 'Erro ao atualizar o registro.');
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  const deleteData = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await api.delete(`${endpoint}/${id}`);
      setData((prev) =>
        Array.isArray(prev) ? prev.filter((item) => item.id !== id) : null
      );
      return { success: true };
    } catch (err) {
      const msg = getErrorMessage(err, 'Erro ao excluir o registro.');
      setError(msg);
      return { success: false, error: msg };
    } finally {
      setLoading(false);
    }
  };

  return { 
    data, 
    loading, 
    error, 
    fetchAll, 
    fetchData: fetchAll, 
    getById,
    create, 
    update, 
    deleteData 
  };
}