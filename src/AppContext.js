import { createContext, useContext } from 'react';

// Everything the screens share (route, search, filters, favourites, ...) is created in App
// and handed down through this context, so any component can call useApp().
export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);
