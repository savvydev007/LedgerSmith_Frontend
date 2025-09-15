import { useMsal } from "@azure/msal-react";
import { useQuery } from "@tanstack/react-query";
import { getApplication } from "@/apis/application";
import { loginRequest } from "../authConfig";

export const useGetApplication = () => {
  const { instance, accounts } = useMsal();
  return useQuery({
    queryKey: ["application"],
    queryFn: () =>
      getApplication(instance, accounts[0], loginRequest.scopes[0]),
  });
};
