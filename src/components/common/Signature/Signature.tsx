import { useState } from "react";
import Grid from "@mui/material/Grid2";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { SignatureModal } from "./SignatureModal";

interface SignatureProps {
  signed: boolean;
  setSigned: (value: boolean) => void;
  signatureData: string | undefined;
  setSignatureData: (value: string) => void;
  hideControls?: boolean;
}

export const Signature: React.FC<SignatureProps> = ({
  signed,
  setSigned,
  signatureData,
  setSignatureData,
  hideControls,
}) => {
  const [showModal, setShowModal] = useState(false);
  const handleSign = () => {
    console.log("handleSign");
    setSigned(true);
  };
  const updateSignature = (signedData: string) => {
    setSignatureData(signedData);
    setSigned(false);
  };

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <Box
          sx={{
            height: "200px",
            border: "1px solid black",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {signatureData ? (
            <img
              src={signatureData}
              alt="signature"
              width={"100%"}
              height={"100%"}
            />
          ) : (
            <Typography>Please add your signature</Typography>
          )}
        </Box>
      </Grid>
      {/* <Grid size={12}>
        {signatureError && (
          <Typography color="error" variant="body2">
            {signatureError?.message as string}
          </Typography>
        )}
        {signedError && (
          <Typography color="error" variant="body2">
            {signedError?.message as string}
          </Typography>
        )}
      </Grid> */}
      {!hideControls && (
        <Grid container size={12}>
          <Grid size={6}>
            <Button
              fullWidth
              variant="contained"
              color="info"
              onClick={() => setShowModal(true)}
            >
              {signatureData ? "Edit" : "Add"} Signature
            </Button>
          </Grid>
          <Grid size={6}>
            <Button
              fullWidth
              variant="contained"
              color="secondary"
              disabled={signed || !signatureData}
              onClick={handleSign}
            >
              Sign
            </Button>
          </Grid>
        </Grid>
      )}
      <SignatureModal
        open={showModal}
        onClose={() => setShowModal(false)}
        title={"Signature"}
        onSave={updateSignature}
      />
    </Grid>
  );
};
