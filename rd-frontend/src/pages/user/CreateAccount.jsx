import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../api/api';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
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
import { ArrowLeft, Wallet } from 'lucide-react';

export default function CreateAccount() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [rdAmount, setRdAmount] = useState('');
  const [totalInstallments, setTotalInstallments] = useState('12');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user) return;

    const amount = parseInt(rdAmount);
    if (isNaN(amount) || amount < 500) {
      toast({
        variant: 'destructive',
        title: 'Invalid Amount',
        description: 'Minimum RD amount is ₹500',
      });
      return;
    }

    setIsLoading(true);

    try {
      const account = await api.createAccount({
        userId: user.id,
        rdAmount: amount,
        totalInstallments: parseInt(totalInstallments),
      });

      toast({
        title: 'Account Created',
        description: `Your RD account ${account.accountNo} has been created successfully!`,
      });

      navigate('/user');
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to create account. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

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
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
              <Wallet className="h-7 w-7 text-primary" />
            </div>
            <CardTitle className="text-xl">Create RD Account</CardTitle>
            <CardDescription>Open a new Recurring Deposit account</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rdAmount">RD Amount (₹)</Label>
                <Input
                  id="rdAmount"
                  type="number"
                  placeholder="Enter monthly deposit amount"
                  value={rdAmount}
                  onChange={(e) => setRdAmount(e.target.value)}
                  min="500"
                  className="h-11"
                  required
                />
                <p className="text-xs text-muted-foreground">Minimum: ₹500</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="installments">Total Installments</Label>
                <Select value={totalInstallments} onValueChange={setTotalInstallments}>
                  <SelectTrigger className="h-11">
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="12">12 Months (1 Year)</SelectItem>
                    <SelectItem value="24">24 Months (2 Years)</SelectItem>
                    <SelectItem value="36">36 Months (3 Years)</SelectItem>
                    <SelectItem value="60">60 Months (5 Years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {rdAmount && (
                <div className="rounded-lg bg-muted p-4">
                  <h4 className="mb-2 font-medium">Account Summary</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Monthly Deposit</span>
                      <span className="font-medium">₹{parseInt(rdAmount || '0').toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-medium">{totalInstallments} months</span>
                    </div>
                    <div className="flex justify-between border-t pt-1">
                      <span className="text-muted-foreground">Total Investment</span>
                      <span className="font-semibold text-primary">
                        ₹{(parseInt(rdAmount || '0') * parseInt(totalInstallments)).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <Button type="submit" className="h-11 w-full" disabled={isLoading}>
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Creating...
                  </div>
                ) : (
                  'Create Account'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
