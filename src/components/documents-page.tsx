"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PlusCircle, FileText, Download, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import type { Document } from "@/lib/types";

const dummyDocuments: Document[] = [
  { id: 'doc-001', name: 'Employee Contract - A. Omar.pdf', url: '#' },
  { id: 'doc-002', name: 'Supplier Agreement - Fresh Produce.pdf', url: '#' },
  { id: 'doc-003', name: 'Lease Agreement.pdf', url: '#' },
];


export function DocumentsPage() {
  const { t } = useApp();
  const [documents, setDocuments] = useState<Document[]>(dummyDocuments);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [newFile, setNewFile] = useState<File | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setNewFile(event.target.files[0]);
    }
  };

  const handleUploadDocument = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const docName = formData.get('name') as string;

    if (!newFile) {
        // Here you would show a toast message
        console.error("No file selected");
        return;
    }
    
    // Simulate upload
    const newDocument: Document = {
        id: `doc-${crypto.randomUUID().slice(0,8)}`,
        name: docName || newFile.name,
        // In a real app, this URL would come from Firebase Storage
        url: URL.createObjectURL(newFile)
    };

    setDocuments(prev => [newDocument, ...prev]);

    setDialogOpen(false);
    setNewFile(null);
    event.currentTarget.reset();
  };

  const handleDeleteDocument = (docId: string) => {
    setDocuments(documents.filter(d => d.id !== docId));
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-headline">
            {t("documents")}
          </h1>
          <Button onClick={() => setDialogOpen(true)}>
            <PlusCircle className="mr-2" />
            {t("uploadDocument")}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{t("documentList")}</CardTitle>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("fileName")}</TableHead>
                  <TableHead className="text-right">{t('actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map(doc => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium flex items-center">
                        <FileText className="mr-2 h-4 w-4 text-muted-foreground" />
                        {doc.name}
                    </TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" asChild>
                           <a href={doc.url} download={doc.name}>
                             <Download className="h-4 w-4" />
                           </a>
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteDocument(doc.id)}>
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>

       <Dialog open={isDialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("uploadDocument")}</DialogTitle>
            <DialogDescription>
              {t("documentFormDescription")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleUploadDocument}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="file" className="text-right">
                  {t("file")}
                </Label>
                <Input
                  id="file"
                  name="file"
                  type="file"
                  required
                  className="col-span-3"
                  onChange={handleFileChange}
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  {t("documentName")}
                </Label>
                <Input
                  id="name"
                  name="name"
                  placeholder={t('optionalDocumentName')}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="ghost">
                  {t("close")}
                </Button>
              </DialogClose>
              <Button type="submit">{t("upload")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
