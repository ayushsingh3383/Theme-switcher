import { createContext,useContext } from "react";

export const ThemeContext=createContext({
    themeMode:"light",
    DarkTheme:()=>{},
    LightTheme:()=>{}
})

//this is we are storing ThemeContextprovider in the form of variable
export const ThemeProvider=ThemeContext.Provider

//we are creating a hook that whenever we call we dont need to mention the context
export default function useTheme(){
    return useContext(ThemeContext) 
}