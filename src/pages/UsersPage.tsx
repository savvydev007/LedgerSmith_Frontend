import { Box, Container } from "@mui/material";
import { Layout } from "./layout";
import UserManagement from "@/components/UserManagement/UserManagement";

export const UsersPage = () => {
  return (
    <Layout>
      <Box sx={{ width: "100%" }}>
        <Container sx={{ py: { xs: 4, sm: 4 } }}>
          <UserManagement />
        </Container>
      </Box>
    </Layout>
  );
};
