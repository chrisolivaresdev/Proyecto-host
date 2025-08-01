import type React from "react"
import { Suspense } from "react"
import { ThemeProvider, createTheme } from "@mui/material/styles"
import CssBaseline from "@mui/material/CssBaseline"
import { Container } from "@mui/material"
import Header from "./components/Header/Header"
import MainContent from "./components/MainContent/MainContent"
import { AppProvider } from "./context/AppContext"
import { GlobalStyles } from "./styles/GlobalStyles"

// import Characters from "rickAndMortyApp/Characters"

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
    },
    secondary: {
      main: "#dc004e",
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
})

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles />
      <AppProvider>
        <Container maxWidth="lg" className="app">
          <Header />
          <Suspense fallback={<div>Loading...</div>}>
            <MainContent />
          </Suspense>
        </Container>
      </AppProvider>
    </ThemeProvider>
  )
}

export default App
