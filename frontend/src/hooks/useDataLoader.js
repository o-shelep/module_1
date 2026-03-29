import { useState, useCallback } from 'react';
import { getUsers, getProducts, getPurchases } from '../api/api';

export function useDataLoader() {
  const [users,     setUsers]     = useState([]);
  const [products,  setProducts]  = useState([]);
  const [purchases, setPurchases] = useState([]);

  const load = useCallback(async () => {
    const [u, p, pu] = await Promise.all([getUsers(), getProducts(), getPurchases()]);
    setUsers(u.data);
    setProducts(p.data);
    setPurchases(pu.data);
  }, []);

  return { users, products, purchases, load };
}
