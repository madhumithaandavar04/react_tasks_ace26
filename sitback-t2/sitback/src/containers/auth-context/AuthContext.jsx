import { createContext, useCallback, useContext, useState,memo, useMemo} from 'react';
import { getFromStorage, saveToStorage, removeFromStorage } from '../../utils/helpers';

export const AuthContext = createContext();

export const AuthProvider = memo(({ children }) => {
  const [currentUser, setCurrentUser] = useState(() => getFromStorage('sitback-user', null));

  const login =useCallback((user) => {
    saveToStorage('sitback-user', user);
    setCurrentUser(user);
  },[]);

  const logout = useCallback(() => {
    removeFromStorage('sitback-user');
    setCurrentUser(null)},[]);
 
const value=useMemo(()=>({ currentUser, login, logout }),[currentUser, login, logout])
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
});

export default AuthContext;
