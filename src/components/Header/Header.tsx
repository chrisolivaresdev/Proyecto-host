"use client"

import type React from "react"
import { useTranslation } from "react-i18next"
import { AppBar, Toolbar, Typography, Select, MenuItem, FormControl, InputLabel } from "@mui/material"
import { HeaderContainer, LanguageSelector } from "./Header.styles"
import Cookies from "js-cookie"


const Header: React.FC = () => {
  const { t, i18n } = useTranslation()

  const handleLanguageChange = (event: any) => {
    window.dispatchEvent(new CustomEvent('languageChange', { detail: event.target.value }));
    i18n.changeLanguage(event.target.value)
    Cookies.set("lang", event.target.value, { expires: 7 }); 
  }

  return (
    <HeaderContainer>
      <AppBar position="static" className="header__app-bar">
        <Toolbar className="header__toolbar">
          <Typography variant="h6" component="h1" className="header__title">
            {t("title")}
          </Typography>

          <LanguageSelector>
            <FormControl size="small" className="header__language-control">
              <InputLabel className="header__language-label">{t("language")}</InputLabel>
              <Select
                value={i18n.language}
                onChange={handleLanguageChange}
                label={t("language")}
                className="header__language-select"
              >
                <MenuItem value="en">English</MenuItem>
                <MenuItem value="es">Español</MenuItem>
              </Select>
            </FormControl>
          </LanguageSelector>
        </Toolbar>
      </AppBar>
    </HeaderContainer>
  )
}

export default Header
