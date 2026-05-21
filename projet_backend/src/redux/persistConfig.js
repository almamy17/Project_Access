import storage from 'redux-persist/lib/storage'; // Utilisez 'redux-persist/lib/sessionStorage' pour sessionStorage

const persistConfig = {
  key: 'root',
  storage,
  // blacklist: ['userState'],
};

export default persistConfig;