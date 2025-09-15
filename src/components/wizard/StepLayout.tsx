import { Box, Typography } from "@mui/material";
import { IStepData } from "@data/questions";
import { NavBar } from "./NavBar";

export const StepLayout = (props: IStepData) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h4">{props.title}</Typography>
      {props.children}
      <NavBar />
    </Box>
  );
};
