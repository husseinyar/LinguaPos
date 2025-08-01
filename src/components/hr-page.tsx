
"use client";

import { useState } from "react";
import { Header } from "@/components/header";
import { useApp } from "@/hooks/use-app";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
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
import type { Employee } from "@/lib/types";

const dummyEmployees: Employee[] = [
  { id: 'emp-001', name: 'Aisha Omar', role: 'Sales Manager', salary: 50000 },
  { id: 'emp-002', name: 'Abdi Farah', role: 'Cashier', salary: 30000 },
  { id: 'emp-003', name: 'Fatuma Aden', role: 'Stock Clerk', salary: 28000 },
];

export function HRPage() {
  const { t } = useApp();
  const [employees, setEmployees] = useState<Employee[]>(dummyEmployees);
  const [isDialogOpen, setDialogOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  const handleOpenDialog = (employee?: Employee) => {
    setEditingEmployee(employee || null);
    setDialogOpen(true);
  };

  const handleDeleteEmployee = (employeeId: string) => {
    setEmployees(employees.filter(e => e.id !== employeeId));
  }

  const handleSaveEmployee = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const employeeData = {
      name: formData.get("name") as string,
      role: formData.get("role") as string,
      salary: parseFloat(formData.get("salary") as string),
    };

    if (editingEmployee) {
      // Update existing employee
      setEmployees(employees.map(e => e.id === editingEmployee.id ? { ...e, ...employeeData } : e));
    } else {
      // Add new employee
      const newEmployee: Employee = {
        id: `emp-${crypto.randomUUID().slice(0, 8)}`,
        ...employeeData,
      };
      setEmployees(prev => [...prev, newEmployee]);
    }

    setDialogOpen(false);
    setEditingEmployee(null);
  };
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex-1 p-4 sm:p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold font-headline">
            {t("hrManagement")}
          </h1>
          <Button onClick={() => handleOpenDialog()}>
            <PlusCircle className="mr-2" />
            {t("addEmployee")}
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{t("employeeList")}</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("employeeName")}</TableHead>
                  <TableHead>{t("role")}</TableHead>
                  <TableHead className="text-right">{t("salary")}</TableHead>
                  <TableHead className="text-right">{t('actions')}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {employees.map(employee => (
                  <TableRow key={employee.id}>
                    <TableCell className="font-medium">{employee.name}</TableCell>
                    <TableCell>{employee.role}</TableCell>
                    <TableCell className="text-right">{formatCurrency(employee.salary)}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(employee)}>
                            <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDeleteEmployee(employee.id)}>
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
            <DialogTitle>{editingEmployee ? t("editEmployee") : t("addEmployee")}</DialogTitle>
            <DialogDescription>
              {t("employeeFormDescription")}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveEmployee}>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">
                  {t("employeeName")}
                </Label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={editingEmployee?.name || ''}
                  required
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="role" className="text-right">
                  {t("role")}
                </Label>
                <Input
                  id="role"
                  name="role"
                  defaultValue={editingEmployee?.role || ''}
                  required
                  className="col-span-3"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="salary" className="text-right">
                  {t("salary")}
                </Label>
                <Input
                  id="salary"
                  name="salary"
                  type="number"
                  step="1000"
                  defaultValue={editingEmployee?.salary || ''}
                  required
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
              <Button type="submit">{t("save")}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

