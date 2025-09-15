import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Avatar,
  Box,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@mui/material";
import { useAuth } from "@/providers/AuthProvider";

export const Header = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const { user, isAuthenticated, logout, editProfile, resetPassword } =
    useAuth();
  const navigate = useNavigate();

  const handleLogoClick = () => {
    navigate("/");
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleUserManagement = () => {
    navigate("/users");
  };

  return (
    <AppBar
      position="fixed"
      color="primary"
      sx={{
        display: "flex",
        alignItems: "center",
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          maxWidth: "1280px",
          width: "100%",
          px: { sm: 3, md: 4 },
        }}
      >
        <Box
          component="img"
          src="https://ledgersmith.cdn.prismic.io/ledgersmith/Zvcme7VsGrYSwF8S_ls-logo-white.svg?fit=max&w=256"
          alt="Logo"
          sx={{ height: 50, cursor: "pointer" }}
          onClick={handleLogoClick}
        />
        {isAuthenticated && user && (
          <Box>
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              <Avatar>{user.name[0]}</Avatar>
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={open}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Box sx={{ px: 2, py: 1 }}>
                <Typography variant="subtitle1" fontWeight="bold">
                  {user.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {user.email}
                </Typography>
              </Box>
              <Divider />
              {user.isAdmin && (
                <MenuItem onClick={handleUserManagement}>
                  User Management
                </MenuItem>
              )}
              <MenuItem onClick={editProfile}>Edit Profile</MenuItem>
              <MenuItem onClick={resetPassword}>Reset Password</MenuItem>
              <Divider />
              <MenuItem onClick={logout} sx={{ color: "red" }}>
                Log Out
              </MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};
