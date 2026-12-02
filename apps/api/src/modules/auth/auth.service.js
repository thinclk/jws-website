import { createToken, verifyPassword } from "../../auth.js";
import { AuthRepository } from "./auth.repository.js";

export class AuthManager {
  constructor(repository = new AuthRepository()) {
    this.repository = repository;
  }

  async authenticate({ username, email, password }) {
    const usernameOrEmail = String(username || email || "").trim().toLowerCase();
    const admin = await this.repository.findByUsernameOrEmail(usernameOrEmail);

    if (!admin || admin.status !== "Active" || !verifyPassword(String(password || ""), admin.passwordHash)) {
      return { status: false, message: "Invalid username or password.", code: 401 };
    }

    const loggedInAdmin = await this.repository.updateLastLogin(admin.id);
    const token = createToken(loggedInAdmin);
    await this.repository.upsertSession(loggedInAdmin.id, token);

    return {
      status: true,
      message: "Authenticated.",
      data: { token, user: this.repository.sanitize(loggedInAdmin) },
    };
  }

  async logout(authUser) {
    if (authUser) {
      await this.repository.deleteSession(authUser.sub);
    }
    return { status: true, message: "Logged out.", data: {} };
  }

  async me(authUser) {
    const admin = await this.repository.findById(authUser.sub);
    if (!admin) {
      return { status: false, message: "Admin not found.", code: 404 };
    }
    return { status: true, message: "Success", data: this.repository.sanitize(admin) };
  }
}
