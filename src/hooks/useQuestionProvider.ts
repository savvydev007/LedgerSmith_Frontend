import { useContext } from "react";
import { QuestionContext } from "@providers/QuestionProvider";

export const useQuestionProvider = () => {
  const context = useContext(QuestionContext);
  if (!context) {
    throw new Error(
      "useQuestionProvider must be used within a QuestionProvider"
    );
  }
  return context;
};
