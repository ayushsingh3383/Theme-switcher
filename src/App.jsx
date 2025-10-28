import { useEffect, useState } from 'react'
import './App.css'
import Card from './components/Card'
import Theme from './components/Theme'
import { ThemeProvider } from './Context/ThemeContext'


function App() {
  const [themeMode,sethemeMode]=useState('light')
  const DarkTheme=()=>{sethemeMode('dark')}
  const LightTheme=()=>{sethemeMode('light')}

  //the actual change in theme is done by making changes in the  html code
  useEffect(()=>{
    document.querySelector('html').classList.remove("dark","light")
    document.querySelector('html').classList.add(themeMode)
  },[themeMode])
  //the values that allow access to in the provider can be accessed by the Theme and Card also while making context we did not mention any function of the theme so if we make the variables with the same name those function are copied in the values whose access we have given
  return (
    <ThemeProvider value={{themeMode,DarkTheme,LightTheme}}>
    <div className="flex flex-wrap min-h-screen items-center">
          <div className="w-full">
              <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
                  <Theme />
              </div>

              <div className="w-full max-w-sm mx-auto">
                  <Card />
              </div>
          </div>
      </div>
    </ThemeProvider>
  )
}

export default App
