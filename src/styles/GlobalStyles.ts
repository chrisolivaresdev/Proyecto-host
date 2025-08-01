import { createGlobalStyle } from "styled-components"

export const GlobalStyles = createGlobalStyle`
  .app {
    min-height: 100vh;
    padding: 0;
  }

  /* BEM methodology classes for consistent styling */
  .block {
    /* Base block styles */
  }

  .block__element {
    /* Element styles */
  }

  .block__element--modifier {
    /* Modifier styles */
  }

  /* Responsive design */
  @media (max-width: 768px) {
    .home__title {
      font-size: 2rem !important;
    }

    .home__subtitle {
      font-size: 1.2rem !important;
    }

    .home__cards-container {
      margin-top: 2rem !important;
    }
  }
`
