"use client"

import type React from "react"
import { useTranslation } from "react-i18next"
import { Typography, Grid, Card, CardContent, CardActions, Button, Chip, Box } from "@mui/material"
import { HomeContainer, CharacterCard, HeroSection } from "./HomePage.styles"
import { useAppContext } from "../../context/AppContext"
import { useMicrofrontendHealth } from "../../hook/useMicrofrontendHealth"

const HomePage: React.FC = () => {
  const { t } = useTranslation()
  const { setCurrentView } = useAppContext()
  const { status } = useMicrofrontendHealth()

  const handleRickAndMortyClick = () => {
    setCurrentView("rickAndMorty")
  }

  const handlePokemonClick = () => {
    setCurrentView("pokemon")
  }

  return (
    <HomeContainer>
      <HeroSection className="home__hero">
        <Typography variant="h2" component="h1" className="home__title" gutterBottom>
          {t("title")}
        </Typography>
        <Typography variant="h5" component="p" className="home__subtitle">
          {t("subtitle")}
        </Typography>
      </HeroSection>

      <Grid container spacing={4} className="home__cards-container">
        <Grid item xs={12} md={6}>
          <CharacterCard className="home__card">
            <Card elevation={3}>
              <CardContent className="home__card-content">
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                  <Typography variant="h5" component="h2" className="home__card-title">
                    {t("rickAndMorty")}
                  </Typography>
                  <Chip
                    label={status.rickAndMorty ? t('avalaible') : t('notAvailable')}
                    color={status.rickAndMorty ? "success" : "warning"}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" className="home__card-description">
                  {t("descriptionRickAndMorty")}
                </Typography>
              </CardContent>
              <CardActions className="home__card-actions">
                <Button
                  size="large"
                  variant="contained"
                  color="primary"
                  onClick={handleRickAndMortyClick}
                  className="home__card-button"
                >
                  {t("rickAndMorty")}
                </Button>
              </CardActions>
            </Card>
          </CharacterCard>
        </Grid>

        <Grid item xs={12} md={6}>
          <CharacterCard className="home__card">
            <Card elevation={3}>
              <CardContent className="home__card-content">
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", mb: 1 }}>
                  <Typography variant="h5" component="h2" className="home__card-title">
                    {t("pokemon")}
                  </Typography>
                  <Chip
                    label={status.pokemon ? t('avalaible') : t('notAvailable')}
                    color={status.pokemon ? "success" : "warning"}
                    size="small"
                  />
                </Box>
                <Typography variant="body2" color="text.secondary" className="home__card-description">
                  {t("descriptionPokemon")}
                </Typography>
              </CardContent>
              <CardActions className="home__card-actions">
                <Button
                  size="large"
                  variant="contained"
                  color="secondary"
                  onClick={handlePokemonClick}
                  className="home__card-button"
                >
                  {t("pokemon")}
                </Button>
              </CardActions>
            </Card>
          </CharacterCard>
        </Grid>
      </Grid>
    </HomeContainer>
  )
}

export default HomePage
