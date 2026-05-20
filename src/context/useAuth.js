import { useContext } from 'react';
import AuthStore from './authStore';

export function useAuth() {
  return useContext(AuthStore);
}
