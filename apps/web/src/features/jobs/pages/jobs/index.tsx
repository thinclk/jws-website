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
import { AppModal } from "@/shared/components/AppModal";
import { PageLoading } from "@/shared/components/PageLoading";
import { createJob, deleteJob, getAdminServices, getJobs, jobImageToWebpDataUrl, updateJob } from "@/shared/services/api";
import type { Job, Service } from "@/shared/types";

const emptyForm = {
  title: "",
  serviceId: "",
  location: "",
  description: "",
  isFeatured: false,
};

export function Jobs() {
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Job | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [beforeFile, setBeforeFile] = useState<File | null>(null);
  const [afterFile, setAfterFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const load = () => getJobs().then(setJobs).catch(() => setJobs([]));

  useEffect(() => {
    load();
    getAdminServices().then(setServices).catch(() => setServices([]));
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm(emptyForm);
    setBeforeFile(null);
    setAfterFile(null);
    setOpen(true);
  };

  const openEdit = (job: Job) => {
    setEditing(job);
    setForm({
      title: job.title,
      serviceId: job.serviceId ? String(job.serviceId) : "",
      location: job.location || "",
      description: job.description || "",
      isFeatured: job.isFeatured,
    });
    setBeforeFile(null);
    setAfterFile(null);
    setOpen(true);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editing && (!beforeFile || !afterFile)) {
      toast.error("Upload both a before and an after photo.");
      return;
    }
    setIsSubmitting(true);
    try {
      const beforeImageData = beforeFile ? await jobImageToWebpDataUrl(beforeFile) : undefined;
      const afterImageData = afterFile ? await jobImageToWebpDataUrl(afterFile) : undefined;
      const payload = {
        title: form.title,
        serviceId: form.serviceId ? Number(form.serviceId) : null,
        location: form.location || null,
        description: form.description || null,
        isFeatured: form.isFeatured,
        beforeImageData,
        afterImageData,
      };
      if (editing) {
        await updateJob(editing.id, payload);
        toast.success("Job updated.");
      } else {
        await createJob(payload);
        toast.success("Job added to the gallery.");
      }
      setOpen(false);
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (job: Job) => {
    if (!confirm(`Delete "${job.title}"? This can't be undone.`)) return;
    try {
      await deleteJob(job.id);
      toast.success("Job deleted.");
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete job.");
    }
  };

  if (!jobs) {
    return <PageLoading label="Loading jobs..." />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Before / After Jobs</h1>
          <p className="text-sm text-muted-foreground">Publish photo pairs for the gallery on your public site.</p>
        </div>
        <Button onClick={openCreate}>
          <Plus className="h-4 w-4" />
          Add job
        </Button>
      </div>

      {jobs.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            No jobs yet. Add your first before &amp; after photo pair.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jobs.map((job) => (
            <Card key={job.id} className="overflow-hidden">
              <div className="grid grid-cols-2">
                <img src={job.beforeImage} alt={`${job.title} before`} className="aspect-[9/16] w-full object-cover" />
                <img src={job.afterImage} alt={`${job.title} after`} className="aspect-[9/16] w-full object-cover" />
              </div>
              <CardContent className="space-y-2 pt-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-medium">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.serviceTitle || "No service linked"}</p>
                  </div>
                  {job.isFeatured ? <Badge>Featured</Badge> : null}
                </div>
                {job.location ? <p className="text-xs text-muted-foreground">{job.location}</p> : null}
                <div className="flex justify-end gap-2 pt-2">
                  <Button variant="ghost" size="icon" onClick={() => openEdit(job)} aria-label="Edit">
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => handleDelete(job)} aria-label="Delete">
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <AppModal
        open={open}
        onOpenChange={setOpen}
        title={editing ? "Edit job" : "Add before / after job"}
        description="Shown in the gallery on your public site."
      >
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="job-title">Title</Label>
            <Input
              id="job-title"
              value={form.title}
              onChange={(event) => setForm((f) => ({ ...f, title: event.target.value }))}
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="job-service">Service</Label>
              <Select
                value={form.serviceId || "none"}
                onValueChange={(value) => setForm((f) => ({ ...f, serviceId: value === "none" ? "" : value }))}
              >
                <SelectTrigger id="job-service">
                  <SelectValue placeholder="None" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  {services.map((service) => (
                    <SelectItem key={service.id} value={String(service.id)}>
                      {service.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="job-location">Location</Label>
              <Input
                id="job-location"
                placeholder="City, State"
                value={form.location}
                onChange={(event) => setForm((f) => ({ ...f, location: event.target.value }))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="job-description">Description</Label>
            <Textarea
              id="job-description"
              rows={2}
              value={form.description}
              onChange={(event) => setForm((f) => ({ ...f, description: event.target.value }))}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="before-image">Before photo{editing ? " (replace)" : ""}</Label>
              <Input
                id="before-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setBeforeFile(event.target.files?.[0] || null)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="after-image">After photo{editing ? " (replace)" : ""}</Label>
              <Input
                id="after-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => setAfterFile(event.target.files?.[0] || null)}
              />
            </div>
          </div>
          <p className="text-xs text-muted-foreground">JPG, PNG, and WEBP photos are saved as optimized WEBP images.</p>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Feature on homepage</p>
              <p className="text-xs text-muted-foreground">Featured jobs are highlighted first in the gallery.</p>
            </div>
            <Switch
              checked={form.isFeatured}
              onCheckedChange={(checked) => setForm((f) => ({ ...f, isFeatured: checked }))}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : editing ? "Save changes" : "Add job"}
            </Button>
          </div>
        </form>
      </AppModal>
    </div>
  );
}
