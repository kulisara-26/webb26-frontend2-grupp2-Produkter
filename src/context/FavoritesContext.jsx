import {useState, createContext} from "react";

export const FavoritesContext = createContext();

export const FavoritesProvider = ({children}) => {
    const [favorite, setFavorite] = useState([]);


function addFavorite(product) {
  setFavorite([...favorite, product]);
}

function removeFavorite(id){
  setFavorite(favorite.filter((product) => product.id !== id));
}

function isFavorite(id) {
    return favorite.some((product)=> product.id === id) ;
}

return(
    <FavoritesContext.Provider value= {{addFavorite, removeFavorite, isFavorite}}>
        {children}
    </FavoritesContext.Provider>)
    }