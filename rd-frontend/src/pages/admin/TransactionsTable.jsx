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
import { ArrowLeftRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function TransactionsTable() {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const data = await api.getAllTransactions();
        setTransactions(data);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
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
            <ArrowLeftRight className="h-7 w-7 text-primary" />
            Transactions
          </h1>
          <p className="text-muted-foreground">All transaction records</p>
        </div>
        <Badge variant="secondary" className="h-8 px-3 text-sm">
          {transactions.length} Total
        </Badge>
      </div>

      <Card className="table-container">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-table-header hover:bg-table-header">
                <TableHead className="font-semibold">Transaction ID</TableHead>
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
        </CardContent>
      </Card>
    </div>
  );
}
