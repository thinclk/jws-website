import { type FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { PageLoading } from "@/shared/components/PageLoading";
import { getSettings, saveSettings, uploadLogo } from "@/shared/services/api";
import type { Setting } from "@/shared/types";

const fieldDefinitions: { name: string; label: string; type: "text" | "textarea" }[] = [
  { name: "company-name", label: "Company name", type: "text" },
  { name: "company-phone", label: "Phone number", type: "text" },
  { name: "company-email", label: "Email address", type: "text" },
  { name: "company-address", label: "Address", type: "text" },
  { name: "business-hours", label: "Business hours", type: "text" },
  { name: "hero-headline", label: "Hero headline", type: "text" },
  { name: "hero-subheadline", label: "Hero subheadline", type: "textarea" },
];

export function Settings() {
  const [form, setForm] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  useEffect(() => {
    getSettings()
      .then((settings: Setting[]) => {
        setForm(Object.fromEntries(settings.map((setting) => [setting.name, setting.value])));
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    try {
      await saveSettings(fieldDefinitions.map((field) => ({ name: field.name, value: form[field.name] || "" })));
      toast.success("Settings saved.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save settings.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogoUpload = async (file: File) => {
    setIsUploadingLogo(true);
    try {
      const result = await uploadLogo(file);
      setForm((f) => ({ ...f, "company-logo": result.location }));
      toast.success("Logo uploaded.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not upload logo.");
    } finally {
      setIsUploadingLogo(false);
    }
  };

  if (!loaded) {
    return <PageLoading label="Loading settings..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground">Company info and homepage copy shown on your public site.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Logo</CardTitle>
          <CardDescription>Shown in the site header and footer.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-lg border bg-muted">
            {form["company-logo"] ? (
              <img src={form["company-logo"]} alt="Company logo" className="h-full w-full object-contain" />
            ) : (
              <span className="text-xs text-muted-foreground">No logo</span>
            )}
          </div>
          <div>
            <Input
              type="file"
              accept="image/*"
              disabled={isUploadingLogo}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) handleLogoUpload(file);
              }}
            />
            <p className="mt-1 text-xs text-muted-foreground">PNG, JPG, WEBP, or SVG, up to 5MB.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 sm:grid-cols-2">
              {fieldDefinitions.map((field) => (
                <div key={field.name} className={field.type === "textarea" ? "space-y-2 sm:col-span-2" : "space-y-2"}>
                  <Label htmlFor={field.name}>{field.label}</Label>
                  {field.type === "textarea" ? (
                    <Textarea
                      id={field.name}
                      rows={3}
                      value={form[field.name] || ""}
                      onChange={(event) => setForm((f) => ({ ...f, [field.name]: event.target.value }))}
                    />
                  ) : (
                    <Input
                      id={field.name}
                      value={form[field.name] || ""}
                      onChange={(event) => setForm((f) => ({ ...f, [field.name]: event.target.value }))}
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-end pt-2">
              <Button type="submit" disabled={isSaving}>
                {isSaving ? "Saving..." : "Save settings"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
