import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState } from 'react';

const KEY = 'favourites';
const FavouritesContext = createContext(null);

export function FavouritesProvider({ children }) {
  const [ids, setIds] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((saved) => saved && setIds(JSON.parse(saved)))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, []);

  // Save only after loading, so the empty start value never overwrites saved data.
  useEffect(() => {
    if (loaded) AsyncStorage.setItem(KEY, JSON.stringify(ids)).catch(() => {});
  }, [ids, loaded]);

  const toggle = (id) =>
    setIds((current) =>
      current.includes(id) ? current.filter((x) => x !== id) : [...current, id]
    );

  return (
    <FavouritesContext.Provider value={{ ids, toggle, isFavourite: (id) => ids.includes(id) }}>
      {children}
    </FavouritesContext.Provider>
  );
}

export const useFavourites = () => useContext(FavouritesContext);
