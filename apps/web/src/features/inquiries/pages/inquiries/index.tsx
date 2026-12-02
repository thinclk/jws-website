import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/components/ui/select";
import { DataTable } from "@/shared/components/DataTable";
import { TableCell, TableRow } from "@/shared/components/ui/table";
import { PageLoading } from "@/shared/components/PageLoading";
import { deleteInquiry, getInquiries, updateInquiryStatus } from "@/shared/services/api";
import type { Inquiry, InquiryStatus } from "@/shared/types";

const statusVariant: Record<InquiryStatus, "default" | "secondary" | "success"> = {
  New: "default",
  Contacted: "secondary",
  Closed: "success",
};

const statuses: InquiryStatus[] = ["New", "Contacted", "Closed"];

export function Inquiries() {
  const [inquiries, setInquiries] = useState<Inquiry[] | null>(null);

  const load = () => getInquiries().then(setInquiries).catch(() => setInquiries([]));

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (inquiry: Inquiry, status: InquiryStatus) => {
    setInquiries((current) =>
      current ? current.map((item) => (item.id === inquiry.id ? { ...item, status } : item)) : current,
    );
    try {
      await updateInquiryStatus(inquiry.id, status);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update status.");
      load();
    }
  };

  const handleDelete = async (inquiry: Inquiry) => {
    if (!confirm(`Delete the inquiry from "${inquiry.name}"?`)) return;
    try {
      await deleteInquiry(inquiry.id);
      toast.success("Inquiry deleted.");
      load();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete inquiry.");
    }
  };

  if (!inquiries) {
    return <PageLoading label="Loading inquiries..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Inquiries</h1>
        <p className="text-sm text-muted-foreground">Quote requests submitted from your public site.</p>
      </div>

      <Card>
        <CardContent className="pt-6">
          {inquiries.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted-foreground">No inquiries yet.</p>
          ) : (
            <DataTable headers={["Name", "Contact", "Service", "Message", "Status", "Received", ""]}>
              {inquiries.map((inquiry) => (
                <TableRow key={inquiry.id}>
                  <TableCell className="font-medium">{inquiry.name}</TableCell>
                  <TableCell>
                    <div className="text-sm">
                      <p>{inquiry.phone}</p>
                      {inquiry.email ? <p className="text-muted-foreground">{inquiry.email}</p> : null}
                    </div>
                  </TableCell>
                  <TableCell>{inquiry.serviceTitle || "—"}</TableCell>
                  <TableCell className="max-w-xs">
                    <p className="line-clamp-2 text-sm text-muted-foreground">{inquiry.message || "—"}</p>
                  </TableCell>
                  <TableCell>
                    <Select value={inquiry.status} onValueChange={(value) => handleStatusChange(inquiry, value as InquiryStatus)}>
                      <SelectTrigger className="h-8 w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {statuses.map((status) => (
                          <SelectItem key={status} value={status}>
                            <Badge variant={statusVariant[status]}>{status}</Badge>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </TableCell>
                  <TableCell>{new Date(inquiry.createdAt).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(inquiry)} aria-label="Delete">
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </DataTable>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
