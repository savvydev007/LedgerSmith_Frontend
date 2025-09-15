import { Box, Container, Typography } from "@mui/material";
import { Layout } from "./layout";

export const PrivacyPolicyPage = () => {
  return (
    <Layout>
      <Box sx={{ width: "100%" }}>
        <Container sx={{ py: { xs: 4, sm: 4 } }}>
          <Typography variant="h3" align="center" sx={{ fontWeight: 600 }}>
            Privacy Policy
          </Typography>
        </Container>
      </Box>
    </Layout>
  );
};
