import { kebabCase } from "lodash";
import { FormControlLabel, Radio, RadioGroup } from "@mui/material";
import { IStepData } from "@data/questions";
import { StepLayout } from "@components/wizard";
import { useQuestionProvider } from "@hooks/useQuestionProvider";

const MultiChoice = (props: IStepData) => {
  const { updateAnswer } = useQuestionProvider();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    updateAnswer(parseInt(e.target.value));
  };
  return (
    <RadioGroup
      aria-label={`${kebabCase(props.title)}-answers`}
      name={`${props.id}-answers`}
      value={props.response?.id.toString() || ""}
      onChange={handleChange} // Add onChange handler
      sx={{ display: "flex", flexDirection: "column", gap: 1 }}
    >
      {props.answers?.map((answer) => (
        <FormControlLabel
          sx={{ border: "1px solid #14299e", margin: 0 }}
          key={answer.id}
          value={answer.id.toString()}
          control={<Radio />}
          label={answer.title}
        />
      ))}
    </RadioGroup>
  );
};

export const MultipleChoiceStep = (props: IStepData) => {
  return (
    <StepLayout {...props}>
      <MultiChoice {...props} />
    </StepLayout>
  );
};
