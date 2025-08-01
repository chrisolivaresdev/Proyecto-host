import styled from "styled-components"
import { Box } from "@mui/material"

export const HomeContainer = styled.main`
  padding: 2rem 0;

  .home__cards-container {
    margin-top: 3rem;
  }
`

export const HeroSection = styled(Box)`
  text-align: center;
  padding: 3rem 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: white;
  margin-bottom: 2rem;

  .home__title {
    font-weight: 700;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  }

  .home__subtitle {
    font-weight: 300;
    opacity: 0.9;
  }
`

export const CharacterCard = styled(Box)`
  height: 100%;

  .MuiCard-root {
    height: 100%;
    display: flex;
    flex-direction: column;
    transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }
  }

  .home__card-content {
    flex-grow: 1;
    padding: 2rem;
  }

  .home__card-title {
    font-weight: 600;
    margin-bottom: 1rem;
    color: #333;
  }

  .home__card-description {
    font-size: 1rem;
    line-height: 1.6;
  }

  .home__card-actions {
    padding: 1rem 2rem 2rem;
    justify-content: center;
  }

  .home__card-button {
    padding: 0.75rem 2rem;
    font-weight: 600;
    text-transform: none;
    border-radius: 8px;
  }
`
