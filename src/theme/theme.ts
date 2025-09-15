import { createTheme } from "@mui/material/styles";
import "@/index.css";

const theme = createTheme({
  palette: {
    primary: {
      main: "rgb(5, 17, 242)",
      contrastText: "#fff",
    },
  },
  typography: {
    fontFamily: ["Montserrat", "sans-serif"].join(","),
  },
});

export default theme;
