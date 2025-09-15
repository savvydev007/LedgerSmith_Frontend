import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import {
  AuthenticationResult,
  EventType,
  PublicClientApplication,
} from "@azure/msal-browser";
import { MsalProvider, useMsal } from "@azure/msal-react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { AuthProvider, QuestionProvider } from "./providers";
import {
  ApplicationPage,
  HomePage,
  PrivacyPolicyPage,
  UsersPage,
} from "./pages";
import { b2cPolicies, loginRequest } from "./authConfig";
import PrivateRoute from "./routes/PrivateRoute";
import AdminRoute from "./routes/AdminRoute";
import { compareIssuingPolicy } from "@utils/claim";
import theme from "./theme/theme";

const Pages = () => {
  const { instance } = useMsal();

  useEffect(() => {
    const callbackId = instance.addEventCallback((event) => {
      if (
        (event.eventType === EventType.LOGIN_SUCCESS ||
          event.eventType === EventType.ACQUIRE_TOKEN_SUCCESS) &&
        event.payload
      ) {
        const payload = event.payload as AuthenticationResult;
        if (
          compareIssuingPolicy(
            payload.idTokenClaims,
            b2cPolicies.names.resetPassword
          )
        ) {
          instance.loginRedirect({
            ...loginRequest,
            authority: b2cPolicies.authorities.signIn.authority,
          });
        }
      }

      if (event.eventType === EventType.LOGIN_FAILURE) {
        if (event.error && event.error.message.includes("AADB2C90118")) {
          const resetPasswordRequest = {
            ...loginRequest,
            authority: b2cPolicies.authorities.resetPassword.authority,
          };
          instance.loginRedirect(resetPasswordRequest);
        }
      }
    });

    instance
      .handleRedirectPromise()
      .then((response) => {
        if (response) {
          console.log("Redirect login successful", response);
        }
      })
      .catch((error) => {
        console.log("Error handling redirect", error);
      });

    return () => {
      if (callbackId) {
        instance.removeEventCallback(callbackId);
      }
    };
  }, [instance]);

  return (
    <Routes>
      <Route path="/" element={<PrivateRoute component={HomePage} />} />
      <Route
        path="/application"
        element={<PrivateRoute component={ApplicationPage} />}
      />
      <Route path="/users" element={<AdminRoute component={UsersPage} />} />
      <Route
        path="/privacy-policy"
        element={<PrivateRoute component={PrivacyPolicyPage} />}
      />
    </Routes>
  );
};

const queryClient = new QueryClient();

function App({ instance }: { instance: PublicClientApplication }) {
  return (
    <MsalProvider instance={instance}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider instance={instance} scopes={loginRequest.scopes}>
          <ThemeProvider theme={theme}>
            <QuestionProvider>
              <CssBaseline />
              <Router>
                <Pages />
              </Router>
            </QuestionProvider>
          </ThemeProvider>
        </AuthProvider>
        <ReactQueryDevtools buttonPosition="bottom-left" />
      </QueryClientProvider>
    </MsalProvider>
  );
}

export default App;
