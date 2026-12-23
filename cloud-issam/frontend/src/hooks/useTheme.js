import { useContext } from "react";
import { ThemeContext } from "../CONTEXT/ThemeContext/ThemeContext";


export function useTheme(){
    const context=useContext(ThemeContext);
    if (!context){
        throw new Error('use theme doit etre utiliser dans un provider')
    }

    return context;
}