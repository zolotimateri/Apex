import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useQuery } from "@tanstack/react-query";
import type { WaitlistSignup } from "@shared/schema";
import { Download, Users, Mail, Calendar } from "lucide-react";
import { format } from "date-fns";

export default function Admin() {
  const { data: signups, isLoading } = useQuery<WaitlistSignup[]>({
    queryKey: ["/api/waitlist"],
  });

  const handleExport = () => {
    if (!signups || signups.length === 0) return;

    const csv = [
      ["Email", "Name", "Signed Up"],
      ...signups.map((signup) => [
        signup.email,
        signup.name || "",
        format(new Date(signup.createdAt), "MMM d, yyyy h:mm a"),
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `waitlist-${format(new Date(), "yyyy-MM-dd")}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const stats = signups
    ? {
        total: signups.length,
        withNames: signups.filter((s) => s.name).length,
        today: signups.filter(
          (s) =>
            new Date(s.createdAt).toDateString() === new Date().toDateString()
        ).length,
      }
    : { total: 0, withNames: 0, today: 0 };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-24 pb-20">
        <div className="container mx-auto px-6">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-serif font-medium text-foreground mb-2">
                Waitlist Dashboard
              </h1>
              <p className="text-muted-foreground">
                Manage your Founders' Circle signups
              </p>
            </div>
            <Button
              onClick={handleExport}
              disabled={!signups || signups.length === 0}
              data-testid="button-export-csv"
            >
              <Download className="h-4 w-4 mr-2" />
              Export CSV
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Signups</p>
                  <p
                    className="text-2xl font-semibold text-foreground"
                    data-testid="text-total-signups"
                  >
                    {isLoading ? "..." : stats.total}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">With Names</p>
                  <p className="text-2xl font-semibold text-foreground">
                    {isLoading ? "..." : stats.withNames}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Today</p>
                  <p className="text-2xl font-semibold text-foreground">
                    {isLoading ? "..." : stats.today}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          {/* Signups Table */}
          <Card>
            <div className="p-6">
              <h2 className="text-xl font-serif font-medium text-foreground mb-4">
                Recent Signups
              </h2>
              {isLoading ? (
                <div className="text-center py-12 text-muted-foreground">
                  Loading signups...
                </div>
              ) : !signups || signups.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  No signups yet. Share your waitlist to get started!
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Email</TableHead>
                        <TableHead>Name</TableHead>
                        <TableHead>Signed Up</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {signups.map((signup) => (
                        <TableRow
                          key={signup.id}
                          data-testid={`row-signup-${signup.id}`}
                        >
                          <TableCell
                            className="font-medium"
                            data-testid={`text-email-${signup.id}`}
                          >
                            {signup.email}
                          </TableCell>
                          <TableCell data-testid={`text-name-${signup.id}`}>
                            {signup.name || "—"}
                          </TableCell>
                          <TableCell
                            className="text-muted-foreground"
                            data-testid={`text-date-${signup.id}`}
                          >
                            {format(
                              new Date(signup.createdAt),
                              "MMM d, yyyy h:mm a"
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
