import conf from "@/conf/conf";
import { Account, Client, ID } from "appwrite";

const JWT_COOKIE_NAME = "a_jwt";
const JWT_MAX_AGE_SECONDS = 900; // Appwrite JWTs expire after 15 minutes

export class AuthService {
  client = new Client();
  account;
  refreshPromise = null;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteUrl)
      .setProject(conf.appwriteProjectId);
    this.account = new Account(this.client);
  }

  setJwtCookie(token, maxAgeSeconds = JWT_MAX_AGE_SECONDS) {
    if (typeof document === "undefined" || !token) return;
    const isHttps =
      typeof window !== "undefined" && window.location.protocol === "https:";
    const secureFlag = isHttps ? "; Secure" : "";
    document.cookie = `${JWT_COOKIE_NAME}=${token}; path=/; Max-Age=${maxAgeSeconds}; SameSite=Lax${secureFlag}`;
  }

  clearJwtCookie() {
    if (typeof document === "undefined") return;
    const isHttps =
      typeof window !== "undefined" && window.location.protocol === "https:";
    const secureFlag = isHttps ? "; Secure" : "";
    document.cookie = `${JWT_COOKIE_NAME}=; Max-Age=0; path=/; SameSite=Lax${secureFlag}`;
  }

  getJwtCookie() {
    if (typeof document === "undefined") return null;
    const prefix = `${JWT_COOKIE_NAME}=`;
    const cookies = document.cookie.split(";");
    for (const rawCookie of cookies) {
      const cookie = rawCookie.trim();
      if (cookie.startsWith(prefix)) {
        return cookie.slice(prefix.length) || null;
      }
    }
    return null;
  }

  getJwtExpiryMs(token) {
    if (!token || typeof atob !== "function") return null;
    try {
      const parts = token.split(".");
      if (parts.length !== 3) return null;
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64.padEnd(Math.ceil(base64.length / 4) * 4, "=");
      const payload = JSON.parse(atob(padded));
      return typeof payload.exp === "number" ? payload.exp * 1000 : null;
    } catch {
      return null;
    }
  }

  isJwtExpiringSoon(bufferMs = 5 * 60 * 1000) {
    const token = this.getJwtCookie();
    if (!token) return true;
    const expMs = this.getJwtExpiryMs(token);
    if (!expMs) return true;
    return Date.now() + bufferMs >= expMs;
  }

  verifyJWT(value) {
    try {
      return this.client.setJWT(value);
    } catch (error) {
      console.error("Appwrite service :: VerifyJWT :: error", error);
      throw error;
    }
  }

  async verifyCurrentUser() {
    try {
      return await this.account.get();
    } catch (error) {
      console.error("Appwrite service :: VerifyCurrentUser :: error", error);
      throw error;
    }
  }

  async getAccountSilently() {
    try {
      return await this.account.get();
    } catch {
      return null;
    }
  }

  async refreshJWT() {
    if (this.refreshPromise) {
      return this.refreshPromise;
    }

    this.refreshPromise = (async () => {
      const user = await this.account.get();
      const jwt = await this.account.createJWT();
      if (!jwt?.jwt) {
        throw new Error("Failed to mint Appwrite JWT");
      }
      this.setJwtCookie(jwt.jwt);
      return { user, jwt: jwt.jwt };
    })();

    try {
      return await this.refreshPromise;
    } finally {
      this.refreshPromise = null;
    }
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(
        ID.unique(),
        email,
        password,
        name
      );
      if (userAccount) {
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.error("Appwrite service :: createAccount :: error", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      let session;
      try {
        session = await this.account.createEmailPasswordSession(
          email,
          password
        );
      } catch (sessionError) {
        const isAlreadyActive =
          sessionError?.type === "user_session_already_exists" ||
          sessionError?.message?.toLowerCase().includes("session is active");
        if (!isAlreadyActive) {
          throw sessionError;
        }
        // Replace any lingering browser session so valid credentials succeed on the first try
        await this.account.deleteSession("current").catch(() => {});
        session = await this.account.createEmailPasswordSession(
          email,
          password
        );
      }

      const jwt = await this.account.createJWT();
      if (jwt?.jwt) {
        this.setJwtCookie(jwt.jwt);
      }
      return session;
    } catch (error) {
      console.error("Appwrite service :: login :: error", error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const session = await this.account.getSession("current");
      return session;
    } catch (error) {
      console.error("Appwrite service :: getCurrentUser :: error", error);
      throw error;
    }
  }

  async logout() {
    try {
      return await this.account.deleteSession("current");
    } catch (error) {
      if (error?.code !== 401) {
        console.error("Appwrite service :: logout :: error", error);
      }
      return null;
    } finally {
      this.clearJwtCookie();
    }
  }

  async sendRecoveryEmail(email) {
    try {
      const response = await this.account.createRecovery(
        email,
        `${conf.url}/admin/reset_password_form`
      );
      return response;
    } catch (error) {
      console.error("Error sending recovery email:", error);
    }
  }

  async resetPassword(userId, secret, password) {
    try {
      const response = await this.account.updateRecovery(
        userId,
        secret,
        password
      );
      return response;
    } catch (error) {
      console.error("Error updating password:", error);
    }
  }
}

const authService = new AuthService();
export default authService;
