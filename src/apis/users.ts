import axios from "axios";
import { AccountInfo, IPublicClientApplication } from "@azure/msal-browser";
import { User } from "@/types/user";
import { getAccessToken } from "./auth";

export const fetchUsers = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string
): Promise<User[]> => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.get<User[]>("/api/users", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to fetch users from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};

export const addUser = async (
  msalInstance: IPublicClientApplication,
  account: AccountInfo,
  scope: string,
  user: User
) => {
  try {
    const token = await getAccessToken(msalInstance, account, scope);
    const response = await axios.post("/api/users", user, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data || "Failed to create a new user from the API."
      );
    } else {
      throw new Error("Unknown Error");
    }
  }
};
