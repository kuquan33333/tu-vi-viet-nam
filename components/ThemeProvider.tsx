'use client';
import {createContext,useContext,useEffect} from 'react';
export type Theme='dark'|'light';
const ThemeContext=createContext<{theme:Theme;toggle:()=>void}>({theme:'light',toggle:()=>{}});
const lightThemeValue={theme:'light' as const,toggle:()=>{}};
export function ThemeProvider({children}:{children:React.ReactNode}){
 // Keep the fixed light theme and publish readiness after hydration without a React state update.
 useEffect(()=>{
  const root=document.documentElement;
  if(root.dataset.theme!=='light')root.dataset.theme='light';
  root.dataset.themeReady='true';
 },[]);
 // Dark mode intentionally remains suspended per UI-BRIEF; the old preference is not erased.
 return <ThemeContext.Provider value={lightThemeValue}>{children}</ThemeContext.Provider>;
}
export const useTheme=()=>useContext(ThemeContext);
