"use server";

import { cookies } from "next/headers";

import { SignJWT, jwtVerify } from "jose";

import axios from "axios";

import api from "./axios";
import type { CommonResponseDataType } from "@/types/common";
import type { LoginRequest, LoginResponseData } from "@/types/dto/auth.dto";
import { securityLogger } from "./security-logger";

const secretKey = process.env.JWT_SECRET || "secret123";
const key = new TextEncoder().encode(secretKey);

// Import at build time — uses the static config value
const SESSION_COOKIE_NAME = "admin-template-session";

export type Session = {
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    privileges: string[];
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
  };
  expires: Date;
};

// Core JWT Functions
export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .sign(key);
}

export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, { algorithms: ["HS256"] });
    
  return payload;
  } catch {
    return null;
  }
}

//  Login Server Action
export async function login(data: LoginRequest): Promise<CommonResponseDataType<LoginResponseData | null>> {
  try {
    const { email, password } = data;

    // DEMO MODE: Skip API call if no backend URL configured
    const isDemoMode = !process.env.NEXT_PUBLIC_API_BASE_URL;
    
    if (isDemoMode) {
      console.log("[DEMO MODE] Bypassing API login, using mock session");
      
      // Create mock response
      const mockApiData: LoginResponseData = {
        message: "Login successful (Demo Mode)",
        idToken: "demo-access-token-" + Date.now(),
        refreshToken: "demo-refresh-token-" + Date.now(),
        expiresIn: "86400",
        user: {
          uid: "demo-user-id",
          email: email,
          displayName: "Demo Admin",
          emailVerified: true,
          role: "admin",
          privileges: ["all"],
          customClaims: { role: "admin", privileges: ["all"] },
        },
      };

      const sessionExpires = new Date(Date.now() + 1000 * 60 * 60 * 24); // 1 day

      const sessionPayload: Session = {
        user: {
          id: mockApiData.user.uid,
          name: mockApiData.user.displayName,
          email: mockApiData.user.email,
          role: mockApiData.user.role,
          privileges: mockApiData.user.privileges || [],
        },
        tokens: {
          accessToken: mockApiData.idToken,
          refreshToken: mockApiData.refreshToken,
        },
        expires: sessionExpires,
      };

      const encryptedSession = await encrypt({
        ...sessionPayload,
        exp: Math.floor(sessionExpires.getTime() / 1000),
      });

      (await cookies()).set(SESSION_COOKIE_NAME, encryptedSession, {
        expires: sessionExpires,
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
      });

      return {
        status: "SUCCESS",
        message: "Login successful (Demo Mode)",
        data: mockApiData,
      };
    }

    // PRODUCTION: Call actual API
    const response = await api.post<CommonResponseDataType<LoginResponseData>>(
      "/api/v1/auth/login",
      { email, password }
    );

    const apiResponse = response.data;

    if (apiResponse.status === "FAIL") {
      securityLogger.logLoginFailure(email, apiResponse.message || "Login failed");

      return apiResponse;
    }

    const apiData = apiResponse.data;

    const sessionExpires = data.rememberMe
      ? new Date(Date.now() + 1000 * 60 * 60 * 24 * 7)
      : new Date(Date.now() + 1000 * parseInt(apiData.expiresIn || "3600"));

    const privileges = apiData.user.customClaims?.privileges || apiData.user.privileges || [];
    
    const sessionPayload: Session = {
      user: {
        id: apiData.user.uid,
        name: apiData.user.displayName,
        email: apiData.user.email,
        role: apiData.user.role,
        privileges: privileges,
      },
      tokens: {
        accessToken: apiData.idToken,
        refreshToken: apiData.refreshToken,
      },
      expires: sessionExpires,
    };
    
    const encryptedSession = await encrypt({
      ...sessionPayload,
      exp: Math.floor(sessionExpires.getTime() / 1000),
    });

    (await cookies()).set(SESSION_COOKIE_NAME, encryptedSession, {
      expires: sessionExpires,
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
    });

    securityLogger.logLoginSuccess(apiData.user.uid, apiData.user.email);

    return apiResponse;
  } catch (error: any) {
    console.error("Login Server Action Failed:", error);

    // Only log as login failure if it's not an internal error
    const isInternalError = error.message?.includes("No refresh token");

    if (!isInternalError) {
      securityLogger.logLoginFailure(
        data.email,
        error.response?.data?.message || error.message || "Unknown error"
      );
    }
    
  return {
      status: "FAIL",
      message: error.response?.data?.message || "An unexpected server error occurred.",
      data: null,
    };
  }
}

//Session Management Functions

export async function getSession(): Promise<Session | null> {

  const sessionCookie = (await cookies()).get(SESSION_COOKIE_NAME)?.value;

  if (!sessionCookie) return null;
  
  const decrypted = await decrypt(sessionCookie);

  if (decrypted) {
    decrypted.expires = new Date(decrypted.expires);
    
    // Check if session has expired
    if (new Date() > decrypted.expires) {
      securityLogger.logSessionExpired(decrypted.user?.id);
      await removeSession();

      return null;
    }
  }

  
  return decrypted;
}

export async function logout() {

  const session = await getSession();

  if (session?.user?.id) {
    securityLogger.logLogout(session.user.id);
  }

  (await cookies()).set(SESSION_COOKIE_NAME, "", { expires: new Date(0) });
}

export async function removeSession() {
  await logout();
}

// Session Update Function ( for Token Refresh)
export async function updateAccessTokenInSession(newAccessToken: string): Promise<void> {
  const session = await getSession();

  if (!session) {
    console.warn("Attempted to update token, but no session was found.");
    
  return;
  }

  session.tokens.accessToken = newAccessToken;

  const encryptedSession = await encrypt({
    ...session,
    exp: Math.floor(new Date(session.expires).getTime() / 1000),
  });

  (await cookies()).set(SESSION_COOKIE_NAME, encryptedSession, {
    expires: new Date(session.expires),
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });

  console.log("Access token updated in session cookie.");
  securityLogger.logTokenRefreshSuccess(session.user.id);
}

export async function refreshToken(
  token: string
): Promise<CommonResponseDataType<{ idToken: string; refreshToken: string; expiresIn: string } | null>> {
  try {
    // We use a direct axios call here to avoid interceptor loops if this call itself fails.
    const response = await axios.post<CommonResponseDataType<{ idToken: string; refreshToken: string; expiresIn: string }>>(
      `${api.defaults.baseURL}/api/v1/auth/refresh-token`,
      { refreshToken: token }
    );

    
  return response.data;
  } catch (error: any) {
    console.error("Refresh token action failed:", error.response?.data?.message);

    securityLogger.logTokenRefreshFailure(
      error.response?.data?.message || error.message || "Unknown error"
    );
    
  return {
      status: "FAIL",
      message: error.response?.data?.message || "Session expired. Please log in again.",
      data: null,
    };
  }
}