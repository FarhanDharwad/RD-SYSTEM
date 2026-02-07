import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../api/api';
import { Button } from '../../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { useToast } from '../../hooks/use-toast';
import RulesAgreementDialog from '../../components/RulesAgreementDialog';
import {
  Wallet,
  CreditCard,
  ArrowLeftRight,
  Landmark,
  LogOut,
  ChevronRight,
  User,
} from 'lucide-react';

export default function UserDashboard() {
  const { user, login, logout } = useAuth();
  const { toast } = useToast();
  const [showRulesDialog, setShowRulesDialog] = useState(false);
  const [isAgreeLoading, setIsAgreeLoading] = useState(false);

  useEffect(() => {
    // Show rules dialog if user hasn't agreed yet
    if (user && !user.hasAgreed) {
      setShowRulesDialog(true);
    }
  }, [user]);

  const handleAgree = async () => {
    if (!user) return;

    setIsAgreeLoading(true);
    try {
      const updatedUser = await api.agreeToRules(user.id);
      login(updatedUser);
      setShowRulesDialog(false);
      toast({
        title: 'Welcome!',
        description: 'Thank you for accepting the terms and conditions.',
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to save agreement. Please try again.',
      });
    } finally {
      setIsAgreeLoading(false);
    }
  };

  const actionCards = [
    {
      title: 'Create Account',
      description: 'Open a new RD account',
      icon: Wallet,
      href: '/user/create-account',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      title: 'Pay Installment',
      description: 'Make your monthly payment',
      icon: CreditCard,
      href: '/user/pay-installment',
      color: 'text-success',
      bgColor: 'bg-success/10',
    },
    {
      title: 'My Transactions',
      description: 'View transaction history',
      icon: ArrowLeftRight,
      href: '/user/transactions',
      color: 'text-info',
      bgColor: 'bg-info/10',
    },
    {
      title: 'My Loans',
      description: 'View loan details',
      icon: Landmark,
      href: '/user/loans',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      title: 'My Profile',
      description: 'View and edit your profile',
      icon: User,
      href: '/user/profile',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Rules Agreement Dialog */}
      <RulesAgreementDialog
        open={showRulesDialog}
        onAgree={handleAgree}
        isLoading={isAgreeLoading}
      />

      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Landmark className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-semibold">RD Management</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/user/profile" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
              <User className="h-4 w-4" />
              <span className="font-medium text-foreground">{user?.fullName}</span>
            </Link>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="animate-fade-in">
          <div className="mb-8">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="text-muted-foreground">Manage your RD accounts and transactions</p>
          </div>

          {/* Action Cards Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {actionCards.map((card) => (
              <Link key={card.title} to={card.href}>
                <Card className="action-card h-full transition-all duration-200 hover:scale-[1.02]">
                  <CardHeader className="pb-3">
                    <div className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${card.bgColor}`}>
                      <card.icon className={`h-6 w-6 ${card.color}`} />
                    </div>
                    <CardTitle className="text-lg">{card.title}</CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-primary">
                      Go to {card.title.toLowerCase()}
                      <ChevronRight className="ml-1 h-4 w-4" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
