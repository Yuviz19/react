import { createContext, useContext } from "react";

// with the initial values of the context
export const ThemeContext = createContext({
  themeMode: "light",
  darkTheme: () => { },
  lightTheme: () => { }
});

export const ThemeProvider = ThemeContext.Provider

export default function useTheme() {
  return useContext(ThemeContext);
}
