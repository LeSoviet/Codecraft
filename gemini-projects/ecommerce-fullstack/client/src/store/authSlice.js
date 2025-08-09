import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  userInfo: localStorage.getItem('userInfo')
    ? JSON.parse(localStorage.getItem('userInfo'))
    : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    // TAREA 17: Implementa los reducers 'setCredentials' y 'logout'.
    // 'setCredentials' debe guardar la info del usuario en el estado y en localStorage.
    // 'logout' debe limpiar la info del usuario del estado y de localStorage.
  },
});

export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;
