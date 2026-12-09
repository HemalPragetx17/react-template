import type { Middleware } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';
import { createStateSyncMiddleware } from 'redux-state-sync';
import type { IApplicationState } from '../store/state/app-state';
import { loadStorage, saveStorage } from '../utils/localStorage';
import authReducer from './slices/authSlice';
import generalReducer from './slices/generalSlice';


const rawPersistentState = loadStorage() as Partial<IApplicationState> | undefined;
const { GeneralData: _ignoredGeneralData, ...persistentState } = rawPersistentState || {};

const store = configureStore({
    reducer: {
        UserData: authReducer,
        GeneralData: generalReducer,
    },
    preloadedState: persistentState as IApplicationState,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(
            createStateSyncMiddleware() as Middleware // 👈 fix
        ),
    devTools: true,
});

store.subscribe(() => {
    const { GeneralData: _generalData, ...stateToPersist } = store.getState();
    return saveStorage(stateToPersist as IApplicationState);
});

export default store;