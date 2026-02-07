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
import { Landmark } from 'lucide-react';

export default function LoansTable() {
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLoans = async () => {
      try {
        const data = await api.getAllLoans();
        setLoans(data);
      } catch (error) {
        console.error('Error fetching loans:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLoans();
  }, []);

  const getStatusBadge = (status) => {
    const styles = {
      APPROVED: 'badge-active',
      PENDING: 'badge-pending',
      REJECTED: 'bg-destructive/10 text-destructive',
      PAID: 'bg-primary/10 text-primary',
    };
    return (
      <Badge className={styles[status]} variant="secondary">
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
            <Landmark className="h-7 w-7 text-primary" />
            Loans
          </h1>
          <p className="text-muted-foreground">All loan applications</p>
        </div>
        <Badge variant="secondary" className="h-8 px-3 text-sm">
          {loans.length} Total
        </Badge>
      </div>

      <Card className="table-container">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-table-header hover:bg-table-header">
                <TableHead className="font-semibold">Loan ID</TableHead>
                <TableHead className="font-semibold">User ID</TableHead>
                <TableHead className="font-semibold">Account ID</TableHead>
                <TableHead className="font-semibold">Amount</TableHead>
                <TableHead className="font-semibold">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans.map((loan) => (
                <TableRow key={loan.loanId} className="hover:bg-table-row-hover">
                  <TableCell className="font-medium">{loan.loanId}</TableCell>
                  <TableCell>{loan.userId}</TableCell>
                  <TableCell>{loan.accountId}</TableCell>
                  <TableCell className="font-semibold">
                    ₹{loan.amount.toLocaleString('en-IN')}
                  </TableCell>
                  <TableCell>{getStatusBadge(loan.status)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
