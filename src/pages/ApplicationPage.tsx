import { Box, Container } from "@mui/material";
import Questionable from "@components/Questionable/Questionable";
import { Layout } from "./layout";

export const ApplicationPage = () => {
  return (
    <Layout>
      <Box sx={{ width: "100%" }}>
        <Container sx={{ py: { xs: 4, sm: 4 } }}>
          <Questionable />
        </Container>
      </Box>
    </Layout>
  );
};
