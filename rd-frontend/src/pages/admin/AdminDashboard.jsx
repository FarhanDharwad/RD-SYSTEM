import { useEffect, useState } from 'react';
import { api } from '../../api/api';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, Wallet, ArrowLeftRight, Landmark, TrendingUp } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAccounts: 0,
    totalTransactions: 0,
    totalLoans: 0,
    activeAccounts: 0,
    pendingLoans: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [users, accounts, transactions, loans] = await Promise.all([
          api.getUsers(),
          api.getAllAccounts(),
          api.getAllTransactions(),
          api.getAllLoans(),
        ]);

        setStats({
          totalUsers: users.filter((u) => u.role === 'USER').length,
          totalAccounts: accounts.length,
          totalTransactions: transactions.length,
          totalLoans: loans.length,
          activeAccounts: accounts.filter((a) => a.status === 'ACTIVE').length,
          pendingLoans: loans.filter((l) => l.status === 'PENDING').length,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      description: 'Registered users',
      color: 'text-primary',
    },
    {
      title: 'Total Accounts',
      value: stats.totalAccounts,
      icon: Wallet,
      description: `${stats.activeAccounts} active`,
      color: 'text-success',
    },
    {
      title: 'Transactions',
      value: stats.totalTransactions,
      icon: ArrowLeftRight,
      description: 'All time',
      color: 'text-info',
    },
    {
      title: 'Loans',
      value: stats.totalLoans,
      icon: Landmark,
      description: `${stats.pendingLoans} pending`,
      color: 'text-accent',
    },
  ];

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
          <h1>Dashboard</h1>
          <p className="text-muted-foreground">Overview of your RD management system</p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="stat-card">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">{stat.value}</div>
              <p className="mt-1 text-xs text-muted-foreground">{stat.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <TrendingUp className="h-5 w-5 text-success" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Active RD Accounts</span>
                <span className="font-semibold">{stats.activeAccounts}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Pending Loan Requests</span>
                <span className="font-semibold">{stats.pendingLoans}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total Transactions</span>
                <span className="font-semibold">{stats.totalTransactions}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Use the sidebar navigation to manage users, accounts, transactions, and loans.
              All data is displayed in table format for easy management.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
