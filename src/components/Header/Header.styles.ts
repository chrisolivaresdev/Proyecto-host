import styled from "styled-components"
import { Box } from "@mui/material"

export const HeaderContainer = styled.header`
  .header__app-bar {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  .header__toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .header__title {
    font-weight: 700;
    color: white;
  }
`

export const LanguageSelector = styled(Box)`
  .header__language-control {
    min-width: 120px;
  }

  .header__language-label,
  .header__language-select {
    color: white;
  }

  .header__language-select {
    .MuiOutlinedInput-notchedOutline {
      border-color: rgba(255, 255, 255, 0.23);
    }

    &:hover .MuiOutlinedInput-notchedOutline {
      border-color: rgba(255, 255, 255, 0.5);
    }

    &.Mui-focused .MuiOutlinedInput-notchedOutline {
      border-color: white;
    }
  }

  .MuiInputLabel-root {
    color: rgba(255, 255, 255, 0.7);

    &.Mui-focused {
      color: white;
    }
  }

  .MuiSvgIcon-root {
    color: white;
  }
`
