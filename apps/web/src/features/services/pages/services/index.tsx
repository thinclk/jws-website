import { type FormEvent, useEffect, useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { Textarea } from "@/shared/components/ui/textarea";
import { Switch } from "@/shared/components/ui/switch";
import { Badge } from "@/shared/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";
import { DataTable } from "@/shared/components/DataTable";
import { TableCell, TableRow } from "@/shared/components/ui/table";
import { AppModal } from "@/shared/components/AppModal";
import { PageLoading } from "@/shared/components/PageLoading";
import { getServiceIcon, SERVICE_ICON_OPTIONS } from "@/shared/utils/serviceIcons";
import { createService, deleteService, fileToDataUrl, getAdminServices, updateService } from "@/shared/services/api";
import type { Service } from "@/shared/types";

const emptyForm = {
  title: "",
  description: "",
  icon: "Sparkles",
  isActive: true,
};

export function Services() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Service | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const load = () => getAdminServices().then(setServices).catch(() => setServices([]));

  useEffect(() => {
    load();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setImageFile(null);
    setOpen(true);
  };

  const openEdit = (service: Service) => {
    setEditing(service);
    setForm({
      title: service.title,
      description: service.description || "",
      icon: service.icon,
      isActive: service.isActive,
    });
    setImageFile(null);
    setOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    try {
      const imageData = imageFile ? await fileToDataUrl(imageFile) : undefined;
      if (editing) {
        await updateService(editing.id, { ...form, imageData });
        toast.success("Service updated.");
      } else {
        await createService({ ...form, imageData });
        toast.success("Service created.");
      }
      setOpen(false);
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (service: Service) => {
    if (!confirm(`Delete "${service.title}"? This can't be undone.`)) return;
    try {
      await deleteService(service.id);
      toast.success("Service deleted.");
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete service.");
    }
  };

  if (!services) {
    return <PageLoading label="Loading services..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Services</h1>
          <p className="text-sm text-muted-foreground">Manage what shows up in the Services section of your site.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add service
        </Button>
      </div>

      <Card>
        <CardContent className="pt-6">
          {services.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No services yet. Add your first one.</p>
          ) : (
            <DataTable headers={["Service", "Status", "Sort", ""]}>
              {services.map((service) => {
                const Icon = getServiceIcon(service.icon);
                return (
                  <TableRow key={service.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="font-medium">{service.title}</p>
                          <p className="max-w-xs truncate text-xs text-muted-foreground">{service.description}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={service.isActive ? "success" : "secondary"}>
                        {service.isActive ? "Active" : "Hidden"}
                      </Badge>
                    </TableCell>
                    <TableCell>{service.sortOrder}</TableCell>
                    <TableCell>
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => openEdit(service)} aria-label="Edit">
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(service)} aria-label="Delete">
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </DataTable>
          )}
        </CardContent>
      </Card>

      <AppModal
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit service" : "Add service"}
        description="This appears in the Services section on your public site."
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={form.title}
              onChange={(event) => setForm((f) => ({ ...f, title: event.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={3}
              value={form.description}
              onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="icon">Icon</Label>
              <Select value={form.icon} onValueChange={(value) => setForm((f) => ({ ...f, icon: value }))}>
                <SelectTrigger id="icon">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_ICON_OPTIONS.map((icon) => (
                    <SelectItem key={icon} value={icon}>
                      {icon}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Photo (optional)</Label>
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={(event) => setImageFile(event.target.files?.[0] || null)}
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Show on site</p>
              <p className="text-xs text-muted-foreground">Hidden services stay saved but won't display publicly.</p>
            </div>
            <Switch
              checked={form.isActive}
              onCheckedChange={(checked) => setForm((f) => ({ ...f, isActive: checked }))}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : editing ? "Save changes" : "Create service"}
            </Button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}
