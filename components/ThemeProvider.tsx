'use client';
import {createContext,useContext} from 'react';
export type Theme='dark'|'light';
const ThemeContext=createContext<{theme:Theme;toggle:()=>void}>({theme:'light',toggle:()=>{}});
const lightThemeValue={theme:'light' as const,toggle:()=>{}};
export function ThemeProvider({children}:{children:React.ReactNode}){
 // The document is authored with data-theme="light"; no post-hydration state update is needed.
 // Dark mode intentionally remains suspended per UI-BRIEF; the old preference is not erased.
 return <ThemeContext.Provider value={lightThemeValue}>{children}</ThemeContext.Provider>;
}
export const useTheme=()=>useContext(ThemeContext);
