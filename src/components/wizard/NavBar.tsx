import { Box, Button } from "@mui/material";
import { useQuestionProvider } from "@hooks/useQuestionProvider";

const PreviousButton = () => {
  const { goToPrevStep, isPrevStepEnabled } = useQuestionProvider();
  const handleBack = () => {
    goToPrevStep();
  };
  return (
    <Button
      variant="contained"
      onClick={handleBack}
      disabled={!isPrevStepEnabled()}
    >
      Prev
    </Button>
  );
};

const NextButton = () => {
  const { goToNextStep, isNextStepEnabled } = useQuestionProvider();
  const handleNext = () => {
    goToNextStep();
  };
  return (
    <Button
      variant="contained"
      onClick={handleNext}
      disabled={!isNextStepEnabled()}
    >
      Next
    </Button>
  );
};

export const NavBar = () => {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
      <PreviousButton />
      <NextButton />
    </Box>
  );
};
