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
import { ArrowLeft, ArrowLeftRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function MyTransactions() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      if (!user) return;
      try {
        const data = await api.getTransactionsByUserId(user.id);
        setTransactions(data);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, [user]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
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
                <ArrowLeftRight className="h-7 w-7 text-primary" />
                My Transactions
              </h1>
              <p className="text-muted-foreground">Your transaction history</p>
            </div>
            <Badge variant="secondary" className="h-8 px-3 text-sm">
              {transactions.length} Total
            </Badge>
          </div>

          <Card className="table-container">
            <CardContent className="p-0">
              {transactions.length === 0 ? (
                <div className="py-12 text-center">
                  <ArrowLeftRight className="mx-auto mb-4 h-12 w-12 text-muted-foreground/50" />
                  <p className="text-muted-foreground">No transactions yet</p>
                </div>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow className="bg-table-header hover:bg-table-header">
                      <TableHead className="font-semibold">ID</TableHead>
                      <TableHead className="font-semibold">Account ID</TableHead>
                      <TableHead className="font-semibold">Amount</TableHead>
                      <TableHead className="font-semibold">Date</TableHead>
                      <TableHead className="font-semibold">Type</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.map((transaction) => (
                      <TableRow key={transaction.transactionId} className="hover:bg-table-row-hover">
                        <TableCell className="font-medium">{transaction.transactionId}</TableCell>
                        <TableCell>{transaction.accountId}</TableCell>
                        <TableCell className="font-semibold">
                          ₹{transaction.amount.toLocaleString('en-IN')}
                        </TableCell>
                        <TableCell>{formatDate(transaction.date)}</TableCell>
                        <TableCell>
                          <Badge
                            variant="secondary"
                            className={
                              transaction.type === 'CREDIT'
                                ? 'badge-active'
                                : 'bg-destructive/10 text-destructive'
                            }
                          >
                            <span className="flex items-center gap-1">
                              {transaction.type === 'CREDIT' ? (
                                <ArrowUpRight className="h-3 w-3" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3" />
                              )}
                              {transaction.type}
                            </span>
                          </Badge>
                        </TableCell>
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
