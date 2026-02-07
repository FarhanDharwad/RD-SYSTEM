// API service for RD Management System
// All API endpoints and mock data

const API_BASE_URL = '/api';

// Mock data for demo
const mockUsers = [
  { id: 1, fullName: 'Admin User', address: 'Mumbai', gender: 'Male', dob: '1985-05-15', occupation: 'Manager', nomineeName: 'Admin Spouse', nomineeAddress: 'Mumbai', nomineeAadhaar: '111111111111', nomineePan: 'ADMIN1234A', aadhaarNo: '123456789012', mobile: '9876543210', role: 'ADMIN' },
  { id: 2, fullName: 'Rahul Sharma', address: 'Delhi', gender: 'Male', dob: '2000-08-15', occupation: 'Engineer', nomineeName: 'Anita Sharma', nomineeAddress: 'Delhi', nomineeAadhaar: '111122223333', nomineePan: 'ABCDE1234F', aadhaarNo: '234567890123', mobile: '9876543211', role: 'USER' },
  { id: 3, fullName: 'Priya Patel', address: 'Ahmedabad', gender: 'Female', dob: '1995-03-22', occupation: 'Teacher', nomineeName: 'Rajesh Patel', nomineeAddress: 'Ahmedabad', nomineeAadhaar: '222233334444', nomineePan: 'PATEL5678B', aadhaarNo: '345678901234', mobile: '9876543212', role: 'USER' },
  { id: 4, fullName: 'Amit Kumar', address: 'Bangalore', gender: 'Male', dob: '1992-11-10', occupation: 'Developer', nomineeName: 'Sunita Kumar', nomineeAddress: 'Bangalore', nomineeAadhaar: '333344445555', nomineePan: 'KUMAR9012C', aadhaarNo: '456789012345', mobile: '9876543213', role: 'USER' },
  { id: 5, fullName: 'Sneha Reddy', address: 'Hyderabad', gender: 'Female', dob: '1998-07-08', occupation: 'Doctor', nomineeName: 'Venkat Reddy', nomineeAddress: 'Hyderabad', nomineeAadhaar: '444455556666', nomineePan: 'REDDY3456D', aadhaarNo: '567890123456', mobile: '9876543214', role: 'USER' },
  { id: 6, fullName: 'Vikram Singh', address: 'Jaipur', gender: 'Male', dob: '1990-01-25', occupation: 'Business', nomineeName: 'Meera Singh', nomineeAddress: 'Jaipur', nomineeAadhaar: '555566667777', nomineePan: 'SINGH7890E', aadhaarNo: '678901234567', mobile: '9876543215', role: 'USER' },
];

const mockAccounts = [
  { accountId: 1, accountNo: 'RD2024001', userId: 2, rdAmount: 5000, totalInstallments: 24, paidInstallments: 12, status: 'ACTIVE' },
  { accountId: 2, accountNo: 'RD2024002', userId: 3, rdAmount: 10000, totalInstallments: 36, paidInstallments: 8, status: 'ACTIVE' },
  { accountId: 3, accountNo: 'RD2024003', userId: 4, rdAmount: 2000, totalInstallments: 12, paidInstallments: 12, status: 'CLOSED' },
  { accountId: 4, accountNo: 'RD2024004', userId: 5, rdAmount: 7500, totalInstallments: 24, paidInstallments: 3, status: 'ACTIVE' },
  { accountId: 5, accountNo: 'RD2024005', userId: 6, rdAmount: 3000, totalInstallments: 18, paidInstallments: 0, status: 'PENDING' },
];

const mockTransactions = [
  { transactionId: 1, accountId: 1, amount: 5000, date: '2024-01-15', type: 'CREDIT' },
  { transactionId: 2, accountId: 1, amount: 5000, date: '2024-02-15', type: 'CREDIT' },
  { transactionId: 3, accountId: 2, amount: 10000, date: '2024-01-20', type: 'CREDIT' },
  { transactionId: 4, accountId: 1, amount: 5000, date: '2024-03-15', type: 'CREDIT' },
  { transactionId: 5, accountId: 3, amount: 2000, date: '2024-01-10', type: 'CREDIT' },
  { transactionId: 6, accountId: 4, amount: 7500, date: '2024-02-01', type: 'CREDIT' },
  { transactionId: 7, accountId: 2, amount: 10000, date: '2024-02-20', type: 'CREDIT' },
  { transactionId: 8, accountId: 1, amount: 5000, date: '2024-04-15', type: 'CREDIT' },
];

const mockLoans = [
  { loanId: 1, userId: 2, accountId: 1, amount: 25000, status: 'APPROVED' },
  { loanId: 2, userId: 3, accountId: 2, amount: 50000, status: 'PENDING' },
  { loanId: 3, userId: 4, accountId: 3, amount: 10000, status: 'PAID' },
  { loanId: 4, userId: 5, accountId: 4, amount: 30000, status: 'REJECTED' },
];

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// API Functions
export const api = {
  // Auth
  async login(data) {
    await delay(500);
    const user = mockUsers.find(u => u.aadhaarNo === data.aadhaar && u.mobile === data.mobile);
    if (user) {
      return { success: true, user };
    }
    return { success: false, message: 'Invalid Aadhaar or Mobile number' };
  },

  async register(data) {
    await delay(500);
    // Check if user already exists
    const existingUser = mockUsers.find(u => u.aadhaarNo === data.aadhaar || u.mobile === data.mobile);
    if (existingUser) {
      return { success: false, message: 'User with this Aadhaar or Mobile already exists' };
    }
    
    const newUser = {
      id: mockUsers.length + 1,
      fullName: data.name,
      address: '',
      aadhaarNo: data.aadhaar,
      mobile: data.mobile,
      gender: data.gender,
      dob: '',
      occupation: '',
      nomineeName: '',
      nomineeAddress: '',
      nomineeAadhaar: '',
      nomineePan: '',
      role: 'USER',
    };
    mockUsers.push(newUser);
    return { success: true, user: newUser };
  },

  // Users
  async getUsers() {
    await delay(300);
    return mockUsers;
  },

  // GET /api/users/profile/{userId}
  async getUserProfile(userId) {
    await delay(200);
    return mockUsers.find(u => u.id === userId);
  },

  // PUT /api/users/update/{userId}
  async updateUser(userId, data) {
    await delay(400);
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }
    if (data.fullName) user.fullName = data.fullName;
    if (data.address) user.address = data.address;
    if (data.mobile) user.mobile = data.mobile;
    if (data.gender) user.gender = data.gender;
    if (data.dob) user.dob = data.dob;
    if (data.occupation) user.occupation = data.occupation;
    if (data.nomineeName) user.nomineeName = data.nomineeName;
    if (data.nomineeAddress) user.nomineeAddress = data.nomineeAddress;
    if (data.nomineeAadhaar) user.nomineeAadhaar = data.nomineeAadhaar;
    if (data.nomineePan) user.nomineePan = data.nomineePan;
    return user;
  },

  async agreeToRules(userId) {
    await delay(300);
    const user = mockUsers.find(u => u.id === userId);
    if (!user) {
      throw new Error('User not found');
    }
    user.hasAgreed = true;
    return user;
  },

  // Accounts
  async getAllAccounts() {
    await delay(300);
    return mockAccounts;
  },

  async getAccountsByUserId(userId) {
    await delay(200);
    return mockAccounts.filter(a => a.userId === userId);
  },

  async createAccount(data) {
    await delay(400);
    const newAccount = {
      accountId: mockAccounts.length + 1,
      accountNo: `RD2024${String(mockAccounts.length + 1).padStart(3, '0')}`,
      userId: data.userId,
      rdAmount: data.rdAmount,
      totalInstallments: data.totalInstallments,
      paidInstallments: 0,
      status: 'PENDING',
    };
    mockAccounts.push(newAccount);
    return newAccount;
  },

  // Transactions
  async getAllTransactions() {
    await delay(300);
    return mockTransactions;
  },

  async getTransactionsByAccountId(accountId) {
    await delay(200);
    return mockTransactions.filter(t => t.accountId === accountId);
  },

  async getTransactionsByUserId(userId) {
    await delay(300);
    const userAccounts = mockAccounts.filter(a => a.userId === userId);
    const accountIds = userAccounts.map(a => a.accountId);
    return mockTransactions.filter(t => accountIds.includes(t.accountId));
  },

  async payInstallment(accountId, amount) {
    await delay(400);
    const newTransaction = {
      transactionId: mockTransactions.length + 1,
      accountId,
      amount,
      date: new Date().toISOString().split('T')[0],
      type: 'CREDIT',
    };
    mockTransactions.push(newTransaction);
    
    // Update account
    const account = mockAccounts.find(a => a.accountId === accountId);
    if (account) {
      account.paidInstallments += 1;
      if (account.status === 'PENDING') {
        account.status = 'ACTIVE';
      }
    }
    
    return newTransaction;
  },

  // Loans
  async getAllLoans() {
    await delay(300);
    return mockLoans;
  },

  async getLoansByUserId(userId) {
    await delay(200);
    return mockLoans.filter(l => l.userId === userId);
  },
};

export default api;
