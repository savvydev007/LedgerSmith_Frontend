import axios from "axios";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";
import { getAccessToken } from "./auth";
import { TApplication, TResponse } from "@/types";

export const getApplication = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string
) => {
  const token = await getAccessToken(msalInstance, account, scope);
  const response = await axios.get<TApplication>("/api/applications", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createApplication = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  status: string,
  current_step: string
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post(
      `/api/applications`,
      { status, current_step },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data ||
          "Failed to create a new application from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const updateApplication = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  data: {
    application_id: string;
    status: string;
    current_step: string;
    responses?: TResponse[];
    signatureData?: string;
  }
) => {
  try {
    const { application_id, status, current_step, responses, signatureData } =
      data;
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.patch(
      `/api/applications/${application_id}`,
      { status, current_step, responses, signature: signatureData },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to update the application from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};
