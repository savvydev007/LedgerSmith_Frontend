import { createContext, useEffect, useState, useCallback } from "react";
import { questions as initialQuestions, IStepData } from "@data/questions";
import { QUESTION_TYPE } from "@utils/enums";
import { TApplication, TApplicationStatus } from "@/types";
import { useGetApplication } from "@/hooks/useGetApplication";
import { useUpdateApplication } from "@/hooks/useUpdateApplication";

interface QuestionContextProps {
  applicationId?: string;
  setApplicationId: (value: string) => void;
  currentStepId: string;
  steps: IStepData[];
  history: string[];
  isPrevStepEnabled: () => boolean;
  goToNextStep: () => void;
  isNextStepEnabled: () => boolean;
  goToPrevStep: () => void;
  updateAnswer: (answerId: number, value?: string) => void;
  getCurrentStep: () => IStepData | undefined;
  getResponses: () => (IStepData | undefined)[];
  goBackToStep: (stepId: string) => void;
  signatureData: string | undefined;
  setSignatureData: (value: string) => void;
  status?: TApplicationStatus;
  setStatus: (value: TApplicationStatus) => void;
}

export const QuestionContext = createContext<QuestionContextProps | null>(null);

interface QuestionProviderProps {
  children: React.ReactNode;
}

export const QuestionProvider: React.FC<QuestionProviderProps> = ({
  children,
}) => {
  const [steps, setSteps] = useState(initialQuestions);
  const [history, setHistory] = useState<string[]>([]);
  const [currentStepId, setCurrentStepId] = useState("M0");
  const [signatureData, setSignatureData] = useState<string>();
  const [status, setStatus] = useState<TApplicationStatus>();
  const [applicationId, setApplicationId] = useState<string>();
  const { data, isLoading } = useGetApplication();
  const { mutateAsync: updateApplication } = useUpdateApplication();

  useEffect(() => {
    if (!isLoading && data) {
      initializeApplication(data);
    }
  }, [isLoading, data]);

  const initializeApplication = useCallback(
    (data: TApplication) => {
      setSignatureData(data.signature);
      setStatus(data.status || "NOT_STARTED");
      setCurrentStepId(data.current_step || "M0");
      setHistory(data.responses?.map((r) => r.question_id) || []);
      setApplicationId(data.id);

      const updatedSteps = steps.map((step) => ({
        ...step,
        response: data.responses?.find((r) => r.question_id === step.id)
          ?.response,
      }));
      setSteps(updatedSteps);
    },
    [steps]
  );

  const isNextStepEnabled = useCallback(() => {
    return steps.find((q) => q.id === currentStepId)?.response !== undefined;
  }, [steps, currentStepId]);

  const goToNextStep = useCallback(() => {
    const currentStep = steps.find((q) => q.id === currentStepId);
    if (!currentStep) return;
    const answerId = currentStep.response ? currentStep.response.id : "default";
    const nextStepId =
      currentStep.next[answerId] || currentStep.next["default"];
    setHistory((prev) => [...prev, currentStepId]);
    setCurrentStepId(nextStepId);

    if (status === "IN_PROGRESS") {
      if (!applicationId) {
        return;
      }
      const newStatus = nextStepId === "Summary" ? "READY_FOR_SIGNING" : status;
      const responses = [...getResponses(), currentStep]
        .filter((step) => !!step)
        .map((step) => ({
          question_id: step.id,
          title: step.title,
          response: step.response,
        }));
      updateApplication({
        application_id: applicationId,
        status: newStatus,
        current_step: nextStepId,
        responses,
      });
      setStatus(newStatus);
    }
  }, [steps, currentStepId, status, applicationId, updateApplication]);

  const isPrevStepEnabled = useCallback(() => history.length > 0, [history]);

  const goToPrevStep = useCallback(() => {
    if (!isPrevStepEnabled()) return;
    setCurrentStepId(history[history.length - 1]);
    setHistory((prev) => prev.slice(0, -1));
  }, [history, isPrevStepEnabled]);

  const updateAnswer = useCallback(
    (answerId: number, value?: string) => {
      setSteps((prevSteps) =>
        prevSteps.map((step) =>
          step.id === currentStepId
            ? {
                ...step,
                response:
                  step.type === QUESTION_TYPE.MULTIPLE_CHOICE
                    ? step.answers?.find((answer) => answer.id === answerId)
                    : { id: answerId, title: value },
              }
            : step
        )
      );
    },
    [currentStepId]
  );

  const getCurrentStep = useCallback(() => {
    const currentStep = steps.find((q) => q.id === currentStepId);
    return currentStep;
  }, [steps, currentStepId]);

  const getResponses = useCallback(() => {
    return history.map((stepId) => steps.find((q) => q.id === stepId));
  }, [history, steps]);

  const goBackToStep = useCallback(
    (stepId: string) => {
      setCurrentStepId(stepId);
      if (stepId === "Summary") return;

      const stepIndex = history.findIndex((id) => id === stepId);
      if (stepIndex === -1) return;

      const stepsToKeep = history.slice(0, stepIndex);
      setHistory(stepsToKeep);
      const responses = stepsToKeep
        .map((stepId) => {
          const step = steps.find((q) => q.id === stepId);
          return step;
        })
        .filter((step) => !!step)
        .map((step) => ({
          question_id: step.id,
          title: step.title,
          response: step.response,
        }));
      updateApplication({
        application_id: applicationId || "",
        status: "IN_PROGRESS",
        current_step: stepId,
        responses,
      });
    },
    [history, steps, applicationId, updateApplication]
  );

  return (
    <QuestionContext.Provider
      value={{
        applicationId,
        setApplicationId,
        currentStepId,
        steps,
        history,
        isPrevStepEnabled,
        isNextStepEnabled,
        goToNextStep,
        goToPrevStep,
        updateAnswer,
        getCurrentStep,
        getResponses,
        goBackToStep,
        signatureData,
        setSignatureData,
        status,
        setStatus,
      }}
    >
      {children}
    </QuestionContext.Provider>
  );
};
