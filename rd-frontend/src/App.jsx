import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { ProtectedRoute } from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import NotFound from "./pages/NotFound";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import UsersTable from "./pages/admin/Userstable";
import AccountsTable from "./pages/admin/AccountsTable";
import TransactionsTable from "./pages/admin/TransactionsTable";
import LoansTable from "./pages/admin/Loanstable";

import UserDashboard from "./pages/user/UserDashboard";
import CreateAccount from "./pages/user/CreateAccount";
import PayInstallment from "./pages/user/PayInstallment";
import MyTransactions from "./pages/user/MyTransactions";
import MyLoans from "./pages/user/MyLoans";
import MyProfile from "./pages/user/MyProfile";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              <Route
                path="/admin"
                element={
                  <ProtectedRoute allowedRoles={["ADMIN"]}>
                    <AdminLayout />
                  </ProtectedRoute>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<UsersTable />} />
                <Route path="accounts" element={<AccountsTable />} />
                <Route path="transactions" element={<TransactionsTable />} />
                <Route path="loans" element={<LoansTable />} />
              </Route>

              <Route
                path="/user"
                element={
                  <ProtectedRoute allowedRoles={["USER"]}>
                    <UserDashboard />
                  </ProtectedRoute>
                }
              />
              <Route path="/user/create-account" element={<ProtectedRoute allowedRoles={["USER"]}><CreateAccount /></ProtectedRoute>} />
              <Route path="/user/pay-installment" element={<ProtectedRoute allowedRoles={["USER"]}><PayInstallment /></ProtectedRoute>} />
              <Route path="/user/transactions" element={<ProtectedRoute allowedRoles={["USER"]}><MyTransactions /></ProtectedRoute>} />
              <Route path="/user/loans" element={<ProtectedRoute allowedRoles={["USER"]}><MyLoans /></ProtectedRoute>} />
              <Route path="/user/profile" element={<ProtectedRoute allowedRoles={["USER"]}><MyProfile /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
