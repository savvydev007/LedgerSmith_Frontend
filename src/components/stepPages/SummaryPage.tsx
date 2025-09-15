import { Box, Button, Typography } from "@mui/material";
import { Signature } from "@components/common/Signature";
import { IStepData } from "@data/questions";
import { useQuestionProvider } from "@hooks/useQuestionProvider";
import { useUpdateApplication } from "@/hooks/useUpdateApplication";

export const SummaryPage: React.FC<IStepData> = (props) => {
  const {
    applicationId,
    getResponses,
    goBackToStep,
    goToNextStep,
    signatureData,
    setSignatureData,
    status,
    setStatus,
  } = useQuestionProvider();

  const { mutate: updateApplication } = useUpdateApplication();

  const responses = getResponses();

  const handleStepClick = (stepId?: string) => {
    if (!stepId || status === "SUBMITTED") return;
    setStatus("IN_PROGRESS");
    goBackToStep(stepId);
  };

  const handleSubmit = () => {
    // TODO: PUT API call to update the status to "SUBMITTED"
    if (status !== "SIGNED") {
      return;
    }
    setStatus("SUBMITTED");
    updateApplication({
      application_id: applicationId || "",
      status: "SUBMITTED",
      current_step: "Summary",
    });
    goToNextStep();
  };

  const handleSigning = (signed: boolean) => {
    const newStatus = signed ? "SIGNED" : "READY_FOR_SIGNING";
    setStatus(newStatus);
    updateApplication({
      application_id: applicationId || "",
      status: newStatus,
      current_step: "Summary",
      signatureData: signed ? signatureData : undefined,
    });
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="h3" color="primary">
        {props.title}
      </Typography>
      {status !== "SUBMITTED" && (
        <Typography variant="h6" color="secondary">
          {props.subTitle}
        </Typography>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
        {responses.map((step) => (
          <Box
            key={step?.id}
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              gap: 1,
            }}
          >
            <Typography
              color="info"
              sx={{ cursor: "pointer" }}
              onClick={() => handleStepClick(step?.id)}
            >
              {step?.title}
            </Typography>
            <Typography sx={{ fontWeight: 700 }}>
              {step?.response?.title}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ width: { xs: "100%", sm: "400px" }, mt: 2 }}>
        <Signature
          signed={status === "SIGNED"}
          setSigned={handleSigning}
          signatureData={signatureData}
          setSignatureData={setSignatureData}
          hideControls={status === "SUBMITTED"}
        />
      </Box>

      {status !== "SUBMITTED" && (
        <Button
          variant="contained"
          sx={{ mt: 5, width: { xs: "100%", sm: "300px" } }}
          color="success"
          disabled={status !== "SIGNED"}
          onClick={handleSubmit}
        >
          Submit
        </Button>
      )}
    </Box>
  );
};
