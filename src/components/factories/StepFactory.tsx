import { Typography } from "@mui/material";
import { IStepData } from "@data/questions";
import { isEnum, PAGE_TYPE, QUESTION_TYPE } from "@utils/enums";
import { PageFactory } from "./PageFactory";
import QuestionFactory from "./QuestionFactory";

export const StepFactory: React.FC<IStepData> = (props) => {
  if (isEnum(QUESTION_TYPE, props.type)) {
    return QuestionFactory(props);
  }
  if (isEnum(PAGE_TYPE, props.type)) {
    return PageFactory(props);
  }
  return <Typography>Invalid Step Type</Typography>;
};
