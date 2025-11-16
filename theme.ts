import { defineConfig, createSystem, defaultConfig } from "@chakra-ui/react"

const config = defineConfig({
  theme: {

    tokens: {
      colors: {
        brownLight: { value: "#5C3D2E" }, 
        brownDark: { value: "#B85C38" },  

        bgLight:  { value: "#FAFAFA" },
        bgDark:   { value: "#2D2424" },
        bgLightGradient: { value: "#FAFAFA99" },
        bgDarkGradient: { value: "#2D2424DD" },
        textLight:{ value: "#2D2424" },
        textDark: { value: "#F1F5F9" },
        outlineLight: { value: "#E5E5E5" }, 
        outlineDark: { value: "#3A2F2F" }
      },
    },

    semanticTokens: {
      colors: {
        bg: {
          value: { _light: "{colors.bgLight}", _dark: "{colors.bgDark}" },
        },
        gradient: {
          value: { _light: "{colors.bgLightGradient}", _dark: "{colors.bgDarkGradient}" },
        },
        text: {
          value: { _light: "{colors.textLight}", _dark: "{colors.textDark}" },
        },
        brand: {
          value: { _light: "{colors.brownLight}", _dark: "{colors.brownDark}" },
        },
        surface: {
          value: { _light: "colors.bgLightGradient", _dark: "colors.bgDarkGradient" },
        },
        border: {
          value: {_light: "colors.outlineLight", _dark: "colors.outlineDark"}
        }
      },
    },

    breakpoints: {
      sm: "320px",
      md: "768px",
      lg: "960px",
      xl: "1200px",
    },

    keyframes: {
      fade: {
        from: { opacity: 0 },
        to:   { opacity: 1 },
      },
    },
  },
  
})

const theme = createSystem(defaultConfig, config)
export default theme
