import AppLayout from "@/layouts/app-layout";
import { BreadcrumbItem } from "@/types";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { useRoute } from "ziggy-js";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpenText, CheckCircle, Plus, X } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Letter } from "@/types/letter";

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Detail Surat",
    href: route("user.letter.index"),
  },
];

const Show = () => {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return "default";
      case "approved":
        return "outline";
      case "rejected":
        return "destructive";

      default:
        return "secondary";
    }
  };

  return (
    <>
      <AppLayout breadcrumbs={breadcrumbs}>
        <Head title="Detail Surat" />

        <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2 text-2xl">
                    <BookOpenText className="h-6 w-6" />
                    Detail Surat
                  </CardTitle>
                  <CardDescription>Detail data pengajuan surat</CardDescription>
                </div>

                <Link href={route("user.letter.index")}>
                  <Button variant={"outline"}>
                    <ArrowLeft />
                    Kembali
                  </Button>
                </Link>
              </div>
            </CardHeader>

            <CardContent>
              <Table className="border">
                <TableBody>
                  <TableRow>
                    <TableHead>Judul</TableHead>
                    <TableCell>TEXT</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead>Deskripsi</TableHead>
                    <TableCell>TEXT</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead>Tipe Surat</TableHead>
                    <TableCell>TEXT</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead>Status Surat</TableHead>
                    <TableCell>
                      <Badge
                        variant={getStatusBadge("pending")}
                        className="capitalize"
                      >
                        Pending
                      </Badge>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead>Yang Menyetujui</TableHead>
                    <TableCell>-</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableHead>File</TableHead>
                    <TableCell>
                      <iframe
                        src={`/storage/letters/`}
                        height="800px"
                        width="100%"
                      ></iframe>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </AppLayout>
    </>
  );
};

export default Show;
