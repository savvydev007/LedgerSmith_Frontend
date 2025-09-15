import { Box } from "@mui/material";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <Header />
      <Box
        component="main"
        sx={{
          marginTop: { xs: 7, sm: 8 },
          flexGrow: 1,
          display: "flex",
        }}
      >
        {children}
      </Box>
      <Footer />
    </Box>
  );
};
