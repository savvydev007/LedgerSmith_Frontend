import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Container,
  Grid2 as Grid,
  Skeleton,
  Typography,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useQuestionProvider } from "@hooks/useQuestionProvider";
import { STATUS_DETAILS } from "@data/constant";
import Home4 from "@/assets/home-4.webp";
import { Layout } from "./layout";
import { useCreateApplication } from "@/hooks/useCreateApplication";

export const HomePage = () => {
  const { status, setStatus, goBackToStep } = useQuestionProvider();
  const navigate = useNavigate();
  const { mutate: createApplication } = useCreateApplication();

  const handleAction = () => {
    if (status === "NOT_STARTED") {
      createApplication({ status: "IN_PROGRESS", current_step: "M0" });
      setStatus("IN_PROGRESS");
    } else if (status === "SUBMITTED") {
      goBackToStep("Summary");
    }
    navigate("/application");
  };

  const renderStatusDescription = () =>
    status ? (
      <Typography color="white" align="center">
        {STATUS_DETAILS[status].description}
      </Typography>
    ) : (
      <Skeleton variant="rounded" sx={{ width: "100%", height: 64 }} />
    );

  const renderActionButton = () =>
    status ? (
      <Button
        variant="contained"
        sx={{
          color: "white",
          borderRadius: 0,
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
          backgroundColor: "primary.light",
          "&:hover": {
            backgroundColor: "rgb(104, 111, 252)",
            boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
          },
          mt: 3,
        }}
        endIcon={<ArrowForwardIcon />}
        onClick={handleAction}
      >
        {STATUS_DETAILS[status].actionButton}
      </Button>
    ) : (
      <Skeleton variant="rectangular" sx={{ width: "50%", height: 36 }} />
    );

  return (
    <Layout>
      <Box
        sx={{
          backgroundColor: "primary.main",
          flexGrow: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Container sx={{ py: { xs: 4, sm: 0 } }}>
          <Grid container>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box
                component="img"
                src={Home4}
                alt="Home"
                sx={{ width: "100%" }}
              />
            </Grid>
            <Grid
              size={{ xs: 12, md: 6 }}
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <Typography
                variant="h3"
                sx={{ fontWeight: 700 }}
                color="white"
                align="center"
              >
                Financial Health Check
              </Typography>
              {renderStatusDescription()}
              {renderActionButton()}
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Layout>
  );
};
