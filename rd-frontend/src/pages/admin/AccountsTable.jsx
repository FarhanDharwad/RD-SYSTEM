import { useEffect, useState } from 'react';
import { api } from '../../api/api';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../../components/ui/table';
import { Badge } from '../../components/ui/badge';
import { Card, CardContent } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { Wallet } from 'lucide-react';

export default function AccountsTable() {
  const [accounts, setAccounts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchAccounts = async () => {
      try {
        const data = await api.getAllAccounts();
        setAccounts(data);
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchAccounts();
  }, []);

  const getStatusBadge = (status) => {
    const variants = {
      ACTIVE: 'badge-active',
      CLOSED: 'badge-closed',
      PENDING: 'badge-pending',
    };
    return (
      <Badge className={variants[status]} variant="secondary">
        {status}
      </Badge>
    );
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="page-header">
        <div>
          <h1 className="flex items-center gap-2">
            <Wallet className="h-7 w-7 text-primary" />
            Accounts
          </h1>
          <p className="text-muted-foreground">All RD accounts in the system</p>
        </div>
        <Badge variant="secondary" className="h-8 px-3 text-sm">
          {accounts.length} Total
        </Badge>
      </div>

      <Card className="table-container">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-table-header hover:bg-table-header">
                <TableHead className="font-semibold">Account ID</TableHead>
                <TableHead className="font-semibold">Account No</TableHead>
                <TableHead className="font-semibold">User ID</TableHead>
                <TableHead className="font-semibold">RD Amount</TableHead>
                <TableHead className="font-semibold">Progress</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((account) => {
                const progress = (account.paidInstallments / account.totalInstallments) * 100;
                return (
                  <TableRow key={account.accountId} className="hover:bg-table-row-hover">
                    <TableCell className="font-medium">{account.accountId}</TableCell>
                    <TableCell className="font-mono text-sm">{account.accountNo}</TableCell>
                    <TableCell>{account.userId}</TableCell>
                    <TableCell className="font-semibold">
                      ₹{account.rdAmount.toLocaleString('en-IN')}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Progress value={progress} className="h-2 w-20" />
                        <span className="text-sm text-muted-foreground">
                          {account.paidInstallments}/{account.totalInstallments}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>{getStatusBadge(account.status)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
