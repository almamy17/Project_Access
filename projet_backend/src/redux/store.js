import { configureStore } from "@reduxjs/toolkit";
import rootReducer from './reducers'
import { persistStore, persistReducer } from 'redux-persist';
import persistConfig from './persistConfig';


const persistedReducer = persistReducer(persistConfig, rootReducer);
const store = configureStore({
    reducer:persistedReducer,
    devTools:true,
    
})
const persistor = persistStore(store);

export { store, persistor };
