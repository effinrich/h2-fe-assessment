import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const systemSans = `-apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif`
const systemMono = `SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace`

// A custom palette needs both the 50–950 scale (tokens) and the role keys
// (semantic tokens) before `colorPalette="brand"` resolves on components.
const config = defineConfig({
  globalCss: {
    html: { colorPalette: "brand" }
  },
  theme: {
    tokens: {
      fonts: {
        heading: { value: `"Inter Variable", ${systemSans}` },
        body: { value: `"Inter Variable", ${systemSans}` },
        mono: { value: systemMono }
      },
      colors: {
        brand: {
          50: { value: "#f5f6fb" },
          100: { value: "#e8eaf6" },
          200: { value: "#cdd2ec" },
          300: { value: "#a9b1dd" },
          400: { value: "#7f89c9" },
          500: { value: "#5a63b0" },
          600: { value: "#3e4596" },
          700: { value: "#333a7d" },
          800: { value: "#282d61" },
          900: { value: "#1c2045" },
          950: { value: "#10122a" }
        }
      }
    },
    semanticTokens: {
      colors: {
        brand: {
          contrast: { value: { _light: "white", _dark: "white" } },
          fg: { value: { _light: "{colors.brand.700}", _dark: "{colors.brand.300}" } },
          subtle: { value: { _light: "{colors.brand.100}", _dark: "{colors.brand.900}" } },
          muted: { value: { _light: "{colors.brand.200}", _dark: "{colors.brand.800}" } },
          emphasized: { value: { _light: "{colors.brand.300}", _dark: "{colors.brand.700}" } },
          solid: { value: { _light: "{colors.brand.600}", _dark: "{colors.brand.600}" } },
          focusRing: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" } },
          border: { value: { _light: "{colors.brand.500}", _dark: "{colors.brand.400}" } }
        },
        // The surface the document sits on: off the panel colour so white
        // pages and panels read as objects on it.
        bg: {
          canvas: { value: { _light: "{colors.brand.50}", _dark: "{colors.brand.950}" } }
        },
        // WCAG AA (4.5:1): Chakra's defaults put white text on the 600 shade of
        // these palettes and red.500 error text on white, both below the ratio.
        fg: {
          error: { value: { _light: "{colors.red.600}", _dark: "{colors.red.400}" } }
        },
        // Chakra's default orange.contrast is black in dark mode, which fit the
        // stock orange.500 solid but fails WCAG AA against our darker override.
        orange: {
          solid: { value: "{colors.orange.700}" },
          contrast: { value: { _light: "white", _dark: "white" } }
        },
        green: { solid: { value: "{colors.green.700}" } },
        teal: { solid: { value: "{colors.teal.700}" } },
        cyan: { solid: { value: "{colors.cyan.700}" } },
        pink: { solid: { value: "{colors.pink.700}" } }
      }
    }
  }
})

export const system = createSystem(defaultConfig, config)
