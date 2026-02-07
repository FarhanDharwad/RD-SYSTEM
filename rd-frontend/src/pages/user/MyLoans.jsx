import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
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
import { ArrowLeft, Landmark } from 'lucide-react';

export default function MyLoans() {
  const { user } = useAuth();
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLoans = async () => {
      if (!user) return;
      try {
        const data = await api.getLoansByUserId(user.id);
        setLoans(data);
      } catch (error) {
        console.error('Error fetching loans:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLoans();
  }, [user]);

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
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-4xl">
        <Link
          to="/user"
          className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>

        <div className="animate-fade-in space-y-6">
          <div className="page-header">
            <div>
              <h1 className="flex items-center gap-2">
                <Landmark className="h-7 w-7 text-primary" />
                My Loans
              </h1>
              <p className="text-muted-foreground">Your loan applications</p>
            </div>
            <Badge variant="secondary" className="h-8 px-3 text-sm">
              {loans.length} Total
            </Badge>
          </div>

          <Card className="table-container">
            <CardContent className="p-0">
              {loans.length === 0 ? (
                <div className="py-12 text-center">
                  <Landmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">No loans found</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-table-header hover:bg-table-header">
                      <TableHead className="font-semibold">Loan ID</TableHead>
                      <TableHead className="font-semibold">Account ID</TableHead>
                      <TableHead className="font-semibold">Amount</TableHead>
                      <TableHead className="font-semibold">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {loans.map((loan) => (
                      <TableRow key={loan.loanId} className="hover:bg-table-row-hover">
                        <TableCell className="font-medium">{loan.loanId}</TableCell>
                        <TableCell>{loan.accountId}</TableCell>
                        <TableCell className="font-semibold">
                          ₹{loan.amount.toLocaleString('en-IN')}
                        </TableCell>
                        <TableCell>{getStatusBadge(loan.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
