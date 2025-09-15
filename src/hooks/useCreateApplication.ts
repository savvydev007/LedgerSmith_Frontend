import { useMutation } from "@tanstack/react-query";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";
import { createApplication } from "@/apis/application";
import { useQuestionProvider } from "./useQuestionProvider";

export const useCreateApplication = () => {
  const { instance, accounts } = useMsal();
  const { setApplicationId } = useQuestionProvider();

  return useMutation({
    mutationFn: ({
      status,
      current_step,
    }: {
      status: string;
      current_step: string;
    }) =>
      createApplication(
        instance,
        accounts[0],
        loginRequest.scopes[0],
        status,
        current_step
      ),
    onError: (error) => {
      console.error("Error creating a new application:", error);
    },
    onSuccess: (application_id) => {
      setApplicationId(application_id);
    },
  });
};
