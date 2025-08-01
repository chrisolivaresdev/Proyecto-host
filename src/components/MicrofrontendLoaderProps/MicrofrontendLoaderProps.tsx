import type React from "react"
import { Suspense, lazy } from "react"
import { Box, CircularProgress, Typography, Alert, Button } from "@mui/material"
import ErrorBoundary from "../ErrorBoundary/ErrorBoundary"
import { Home } from "lucide-react"
import { useTranslation } from "react-i18next"

interface MicrofrontendLoaderProps {
  name: string
  loader: () => Promise<{ default: React.ComponentType<any> }>
  onGoHome: () => void
  fallbackMessage?: string
}

const MicrofrontendLoader: React.FC<MicrofrontendLoaderProps> = ({ name, loader, onGoHome, fallbackMessage }) => {
  
  const { t } = useTranslation()
  const LazyComponent = lazy(loader)

  const LoadingFallback: React.FC<{ name: string }> = ({ name }) => (
  <Box
    sx={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "400px",
      gap: 2,
    }}
  >
    <CircularProgress size={40} />
    <Typography variant="h6" color="text.secondary">
      {t('loading')} {name}...
    </Typography>
  </Box>
)

  return (
    <ErrorBoundary
      onGoHome={onGoHome}
      fallback={
        <Box sx={{ p: 3, maxWidth: 600, mx: "auto", mt: 4 }}>
          <Button
          variant="contained"
          startIcon={<Home size={16} />}
          onClick={onGoHome}
          sx={{ mb: 2, backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "#fff" }}
        >
          {t('goToStart')}
        </Button>
          <Alert severity="warning">
            <Typography variant="h6" gutterBottom>
              {name} {t('notAvailable')}
            </Typography>
            <Typography variant="body2">
              {fallbackMessage}
            </Typography>
          </Alert>
      
        </Box>
      }
    >
      <Suspense fallback={<LoadingFallback name={name} />}>
       <Button
          variant="contained"
          startIcon={<Home size={16} />}
          onClick={onGoHome}
          sx={{ mt: 2, backgroundImage: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "#fff" }}
        >
          {t('goToStart')}
        </Button>
        <LazyComponent />
      </Suspense>
    </ErrorBoundary>
  )
}

export default MicrofrontendLoader
