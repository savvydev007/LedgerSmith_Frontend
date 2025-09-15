import { useNavigate } from "react-router-dom";
import { Typography, Box, CircularProgress } from "@mui/material";
import { useQuestionProvider } from "@hooks/useQuestionProvider";
import { StepFactory } from "@components/factories";

const Questionable = () => {
  const navigate = useNavigate();
  const { getCurrentStep, status } = useQuestionProvider();
  const currentQuestion = getCurrentStep();
  if (!status) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }
  if (status === "NOT_STARTED") {
    navigate("/");
  }
  if (!currentQuestion)
    return <Typography variant="h5">No questions found!</Typography>;
  return (
    <Box>
      <StepFactory {...currentQuestion} />
    </Box>
  );
};

export default Questionable;
