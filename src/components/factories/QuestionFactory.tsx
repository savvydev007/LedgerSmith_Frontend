import { Typography } from "@mui/material";
import { IStepData } from "@data/questions";
import { MultipleChoiceStep, TextInputStep } from "@components/questions";
import { QUESTION_TYPE } from "@utils/enums";

const QuestionFactory = (props: IStepData) => {
  switch (props.type) {
    case QUESTION_TYPE.MULTIPLE_CHOICE:
      return <MultipleChoiceStep {...props} />;
    case QUESTION_TYPE.TEXT:
      return <TextInputStep {...props} />;
    default:
      return <Typography>Invalid Question Type</Typography>;
  }
};

export default QuestionFactory;
