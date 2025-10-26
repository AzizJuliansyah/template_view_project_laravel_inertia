import InputError from "@/components/input-error";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AppLayout from "@/layouts/app-layout";
import { type BreadcrumbItem } from "@/types";
import { Head } from "@inertiajs/react";
import { BookOpenText, Edit, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useRoute } from "ziggy-js";

const route = useRoute();

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: "Jenis Surat",
    href: route("admin.letter-type.index"),
  },
];

export default function Index() {
  const [openInputDialog, setOpenInputDialog] = useState(false);

  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Jenis Surat" />
      <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
        <Card>
          <CardHeader>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <BookOpenText className="h-6 w-6" />
                  Manajemen Jenis Surat
                </CardTitle>
                <CardDescription>Kelola data jenis surat</CardDescription>
              </div>

              <Button onClick={() => setOpenInputDialog(true)}>
                <Plus />
                Tambah Data
              </Button>
            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>No</TableHead>
                  <TableHead>Jenis</TableHead>
                  <TableHead>Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>1</TableCell>
                  <TableCell>Izin</TableCell>
                  <TableCell>
                    <div className="items-center gap-2 flex">
                      <Button
                        variant={"secondary"}
                        onClick={() => {
                          setOpenInputDialog(true);
                        }}
                      >
                        <Edit /> Edit
                      </Button>
                      <Button
                        variant={"destructive"}
                        onClick={() => {
                          setOpenDeleteDialog(true);
                        }}
                      >
                        <Trash2 /> Hapus
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Dialog open={openInputDialog} onOpenChange={setOpenInputDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Input Data</DialogTitle>
            <DialogDescription>
              Isi formulir untuk input data jenis surat
            </DialogDescription>
          </DialogHeader>

          <CardContent className="p-0">
            <form className="mt-5">
              <div>
                <Label htmlFor="type">Jenis Surat</Label>
                <Input
                  id="type"
                  type="text"
                  name="type"
                  value=""
                  className={`border-red-500 focus:border-red-500`}
                  tabIndex={1}
                  autoComplete="type"
                  placeholder="Masukan jenis surat"
                  autoFocus
                />
                <InputError message="" />
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant={"outline"}
                  onClick={() => setOpenInputDialog(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Submit</Button>
              </div>
            </form>
          </CardContent>
        </DialogContent>
      </Dialog>

      <Dialog open={openDeleteDialog} onOpenChange={setOpenDeleteDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Data</DialogTitle>
            <DialogDescription>
              Apakah anda yakin ingin menghapus jenis surat?
            </DialogDescription>
          </DialogHeader>

          <CardContent className="p-0">
            <div className="flex items-center justify-end gap-2">
              <Button
                type="button"
                variant={"outline"}
                onClick={() => setOpenDeleteDialog(false)}
              >
                Cancel
              </Button>
              <Button type="submit" variant={"destructive"}>
                Hapus
              </Button>
            </div>
          </CardContent>
        </DialogContent>
      </Dialog>
    </AppLayout>
  );
}
