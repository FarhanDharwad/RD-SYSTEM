import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../api/api';
import { Button } from '../../components/ui/button';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../components/ui/select';
import { useToast } from '../../hooks/use-toast';
import { ArrowLeft, CreditCard } from 'lucide-react';

export default function PayInstallment() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    const fetchAccounts = async () => {
      if (!user) return;
      try {
        const data = await api.getAccountsByUserId(user.id);
        const activeAccounts = data.filter(a => a.status === 'ACTIVE' || a.status === 'PENDING');
        setAccounts(activeAccounts);
      } catch (error) {
        console.error('Error fetching accounts:', error);
      } finally {
        setIsFetching(false);
      }
    };

    fetchAccounts();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedAccount) {
      toast({
        variant: 'destructive',
        title: 'Select Account',
        description: 'Please select an account to pay installment',
      });
      return;
    }

    const account = accounts.find(a => a.accountId.toString() === selectedAccount);
    if (!account) return;

    setIsLoading(true);

    try {
      await api.payInstallment(account.accountId, account.rdAmount);

      toast({
        title: 'Payment Successful',
        description: `₹${account.rdAmount.toLocaleString('en-IN')} paid successfully!`,
      });

      navigate('/user');
    } catch {
      toast({
        variant: 'destructive',
        title: 'Payment Failed',
        description: 'Failed to process payment. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectedAccountData = accounts.find(a => a.accountId.toString() === selectedAccount);

  if (isFetching) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-lg">
        <Link
          to="/user"
          className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Dashboard
        </Link>

        <Card className="animate-slide-up shadow-elevated">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-success/10">
              <CreditCard className="h-7 w-7 text-success" />
            </div>
            <CardTitle className="text-xl">Pay Installment</CardTitle>
            <CardDescription>Make your monthly RD payment</CardDescription>
          </CardHeader>
          <CardContent>
            {accounts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No active accounts found</p>
                <Link to="/user/create-account">
                  <Button>Create Account</Button>
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="account">Select Account</Label>
                  <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                    <SelectTrigger className="h-11">
                      <SelectValue placeholder="Choose an account" />
                    </SelectTrigger>
                    <SelectContent>
                      {accounts.map((account) => (
                        <SelectItem key={account.accountId} value={account.accountId.toString()}>
                          {account.accountNo} - ₹{account.rdAmount.toLocaleString('en-IN')}/month
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {selectedAccountData && (
                  <div className="rounded-lg bg-muted p-4">
                    <h4 className="mb-2 font-medium">Payment Details</h4>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Account No</span>
                        <span className="font-medium">{selectedAccountData.accountNo}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium">
                          {selectedAccountData.paidInstallments}/{selectedAccountData.totalInstallments}
                        </span>
                      </div>
                      <div className="flex justify-between border-t pt-1">
                        <span className="text-muted-foreground">Amount to Pay</span>
                        <span className="font-semibold text-success">
                          ₹{selectedAccountData.rdAmount.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <Button
                  type="submit"
                  className="h-11 w-full"
                  disabled={isLoading || !selectedAccount}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                      Processing...
                    </div>
                  ) : (
                    'Pay Now'
                  )}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
