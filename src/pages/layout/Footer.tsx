import { useNavigate } from "react-router-dom";
import { Box, IconButton, Link, Typography } from "@mui/material";
import WaveSvg from "@assets/wave.svg";
import LinkedinSvg from "@assets/linkedin.svg?react";
import FacebookSvg from "@assets/facebook.svg?react";
import InstagramSvg from "@assets/instagram.svg?react";
export const Footer = () => {
  const navigate = useNavigate();

  const handlePrivacyClick = () => {
    navigate("/privacy-policy");
  };

  const handleLogoClick = () => {
    navigate("/");
  };

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: "primary.main",
        backgroundImage: `url(${WaveSvg})`,
        backgroundSize: "cover",
        color: "white",
      }}
    >
      <Box
        sx={{
          mx: "auto",
          px: { xs: 3, sm: 4 },
          pt: { xs: 4, sm: 6 },
          maxWidth: "1280px",
          width: "100%",
          pb: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: { sm: "center", xs: "flex-start" },
            flexDirection: { sm: "row", xs: "column-reverse" },
            gap: 2,
          }}
        >
          <Box
            component="img"
            src="https://ledgersmith.cdn.prismic.io/ledgersmith/Zvcme7VsGrYSwF8S_ls-logo-white.svg?fit=max&w=256"
            alt="Logo"
            sx={{ width: 64, cursor: "pointer" }}
            onClick={handleLogoClick}
          />
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 1,
            }}
          >
            <IconButton
              color="inherit"
              href="https://www.linkedin.com/company/ledersmith/"
            >
              <LinkedinSvg />
            </IconButton>
            <IconButton
              color="inherit"
              href="https://www.facebook.com/profile.php?id=61563121646225&sk=about"
            >
              <FacebookSvg />
            </IconButton>
            <IconButton
              color="inherit"
              href="https://www.instagram.com/ledgersmith_au/"
            >
              <InstagramSvg />
            </IconButton>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "row" },
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 1,
            mt: 16,
          }}
        >
          <Typography>
            @ {new Date().getFullYear()} LedgerSmith Pty Ltd. All rights
            reserved
          </Typography>
          <Link
            color="primary.contrastText"
            underline="none"
            onClick={handlePrivacyClick}
            sx={{ cursor: "pointer" }}
          >
            Privacy Policy
          </Link>
        </Box>
      </Box>
    </Box>
  );
};
