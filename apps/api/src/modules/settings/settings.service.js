import { SettingsRepository } from "./settings.repository.js";
import { saveBase64Image } from "../../shared/utils/imageStorage.js";

const PUBLIC_KEYS = [
  "company-name",
  "company-phone",
  "company-email",
  "company-address",
  "company-logo",
  "hero-headline",
  "hero-subheadline",
  "business-hours",
];

const DEFAULTS = {
  "company-name": "JWS Cleaning Services",
  "company-phone": "",
  "company-email": "",
  "company-address": "",
  "company-logo": "/logo.png",
  "hero-headline": "Cleaning that shows, results that last.",
  "hero-subheadline": "From lawns to rooftops, JWS Cleaning Services brings your property back to life.",
  "business-hours": "Mon - Sat: 8:00 AM - 6:00 PM",
};

export class SettingsManager {
  constructor(repository = new SettingsRepository()) {
    this.repository = repository;
  }

  async index() {
    return { status: true, message: "Settings retrieved successfully.", data: await this.repository.all() };
  }

  async publicSettings() {
    const all = await this.repository.all();
    const byName = Object.fromEntries(all.map((setting) => [setting.name, setting.value]));
    const data = Object.fromEntries(PUBLIC_KEYS.map((key) => [key, byName[key] ?? DEFAULTS[key] ?? ""]));
    return { status: true, message: "Public settings retrieved successfully.", data };
  }

  async save(input) {
    const settings = await this.repository.save(input.settings.map((setting) => ({
      name: String(setting.name).trim(),
      value: String(setting.value ?? ""),
    })));
    return { status: true, message: "Settings saved successfully.", data: settings };
  }

  async uploadLogo(input) {
    const result = await saveBase64Image(input.dataUrl, "logos", "company-logo");
    if (result.error) {
      return { status: false, message: result.error, code: 400 };
    }

    await this.repository.save([{ name: "company-logo", value: result.location }]);
    return { status: true, message: "Logo uploaded successfully.", data: { location: result.location } };
  }
}
