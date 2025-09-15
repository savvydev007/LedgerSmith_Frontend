import { TextField } from "@mui/material";
import { IStepData } from "@data/questions";
import { StepLayout } from "@components/wizard";
import { useQuestionProvider } from "@hooks/useQuestionProvider";

const TextInputChoice = (props: IStepData) => {
  const { updateAnswer } = useQuestionProvider();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
    updateAnswer(0, e.target.value);
  };
  return (
    <TextField value={props.response?.title || ""} onChange={handleChange} />
  );
};

export const TextInputStep = (props: IStepData) => {
  return (
    <StepLayout {...props}>
      <TextInputChoice {...props} />
    </StepLayout>
  );
};
