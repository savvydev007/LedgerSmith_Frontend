import { useMutation } from "@tanstack/react-query";
import { useMsal } from "@azure/msal-react";
import { loginRequest } from "../authConfig";
import { updateApplication } from "@/apis/application";
import { TResponse } from "@/types";

export const useUpdateApplication = () => {
  const { instance, accounts } = useMsal();

  return useMutation({
    mutationFn: ({
      application_id,
      status,
      current_step,
      responses,
      signatureData,
    }: {
      application_id: string;
      status: string;
      current_step: string;
      signatureData?: string;
      responses?: TResponse[];
    }) =>
      updateApplication(instance, accounts[0], loginRequest.scopes[0], {
        application_id,
        status,
        current_step,
        responses,
        signatureData,
      }),
    onError: (error) => {
      console.error("Error updating an application:", error);
    },
  });
};
