import { darkScrollbar } from "@mui/material"

export const themeSettings = (mode) => {
    return {
        palette: {
            mode: mode,
            ...(mode === "dark" ? {
                primary: {
                    main: "#CE93D8"
                },
                secondary: {
                    main: "#94a3b8"
                }
            } : {
                primary: {
                    main: "#673AB7"
                },
                secondary: {
                    main: "#64748b"
                }
            })
        },
        components: {
            MuiCssBaseline: {
                styleOverrides: (themeParam) => ({
                    body: themeParam.palette.mode === "dark" ? darkScrollbar() : null
                })
            }
        }
    }
}