import { useNavigate } from "react-router-dom";
import { Box, Button, Typography } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { IStepData } from "@data/questions";

export const EndPage: React.FC<IStepData> = (props) => {
  const navigate = useNavigate();
  const handleBackToDashboard = () => {
    navigate("/");
  };
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <Typography variant="h3" color="primary" align="center">
        {props.title}
      </Typography>
      <Typography variant="h6" color="secondary" align="center">
        {props.subTitle}
      </Typography>

      <Button
        variant="contained"
        sx={{
          color: "white",
          borderRadius: 0,
          boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
          backgroundColor: "success.light",
          "&:hover": {
            backgroundColor: "rgb(104, 111, 252)",
            boxShadow: "0px 1px 3px rgba(0, 0, 0, 0.2)",
          },
          mt: 3,
        }}
        color="success"
        endIcon={<ArrowForwardIcon />}
        onClick={handleBackToDashboard}
      >
        Go to Dashboard
      </Button>
    </Box>
  );
};
