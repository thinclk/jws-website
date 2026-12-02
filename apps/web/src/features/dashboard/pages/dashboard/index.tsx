import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Images, Inbox, Sparkles } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { DataTable } from "@/shared/components/DataTable";
import { TableCell, TableRow } from "@/shared/components/ui/table";
import { PageLoading } from "@/shared/components/PageLoading";
import { getAdminServices, getInquiries, getJobs } from "@/shared/services/api";
import type { Inquiry, Job, Service } from "@/shared/types";

const statusVariant: Record<Inquiry["status"], "default" | "secondary" | "success"> = {
  New: "default",
  Contacted: "secondary",
  Closed: "success",
};

export function Dashboard() {
  const [services, setServices] = useState<Service[] | null>(null);
  const [jobs, setJobs] = useState<Job[] | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);

  useEffect(() => {
    getAdminServices().then(setServices).catch(() => setServices([]));
    getJobs().then(setJobs).catch(() => setJobs([]));
    getInquiries().then(setInquiries).catch(() => setInquiries([]));
  }, []);

  if (!services || !jobs || !inquiries) {
    return <PageLoading label="Loading dashboard..." />;
  }

  const newInquiries = inquiries.filter((inquiry) => inquiry.status === "New").length;
  const recentInquiries = inquiries.slice(0, 6);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground">A quick look at your services, gallery, and leads.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
            <CardDescription>Active services</CardDescription>
            <Sparkles className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-3xl font-semibold">{services.filter((s) => s.isActive).length}</p>
            <Link to="/admin/services" className="text-sm text-primary hover:underline">
              Manage services
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
            <CardDescription>Gallery jobs</CardDescription>
            <Images className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-3xl font-semibold">{jobs.length}</p>
            <Link to="/admin/jobs" className="text-sm text-primary hover:underline">
              Manage before &amp; after jobs
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex-row items-center justify-between gap-2 pb-2">
            <CardDescription>New inquiries</CardDescription>
            <Inbox className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent className="pt-0">
            <p className="text-3xl font-semibold">{newInquiries}</p>
            <Link to="/admin/inquiries" className="text-sm text-primary hover:underline">
              View inquiries
            </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Recent inquiries</CardTitle>
          <CardDescription>The latest quote requests from your website.</CardDescription>
        </CardHeader>
        <CardContent>
          {recentInquiries.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">No inquiries yet.</p>
          ) : (
            <DataTable headers={["Name", "Phone", "Service", "Status", "Received"]}>
              {recentInquiries.map((inquiry) => (
                <TableRow key={inquiry.id}>
                  <TableCell className="font-medium">{inquiry.name}</TableCell>
                  <TableCell>{inquiry.phone}</TableCell>
                  <TableCell>{inquiry.serviceTitle || "—"}</TableCell>
                  <TableCell>
                    <Badge variant={statusVariant[inquiry.status]}>{inquiry.status}</Badge>
                  </TableCell>
                  <TableCell>{new Date(inquiry.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </DataTable>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
