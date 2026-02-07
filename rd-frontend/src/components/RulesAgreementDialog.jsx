import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import { ScrollArea } from '../components/ui/scroll-area';
import { AlertTriangle, FileText, IndianRupee, Calendar, CreditCard, CheckCircle2 } from 'lucide-react';

export default function RulesAgreementDialog({ open, onAgree, isLoading }) {
  const [hasRead, setHasRead] = useState(false);
  const [hasAgreed, setHasAgreed] = useState(false);

  const rules = [
    {
      icon: Calendar,
      title: 'Monthly Deposit Requirement',
      description: 'The RD (Recurring Deposit) amount must be deposited every month.',
    },
    {
      icon: AlertTriangle,
      title: 'Late Payment Penalty',
      description: 'If the RD amount is not paid on the scheduled date of the month, a fine will be charged. For each missed day, ₹50 will be charged as a penalty.',
    },
    {
      icon: IndianRupee,
      title: 'Early Closure Penalty',
      description: 'Once started, the RD account cannot be closed before maturity. If it is closed early, 40% of the deposited amount will be deducted as a penalty.',
    },
    {
      icon: CreditCard,
      title: 'Loan Against RD',
      description: 'Loans provided through the institution will be given only against an RD account. The RD account must be at least 6 months old to be eligible for a loan.',
    },
    {
      icon: FileText,
      title: 'RD Account Mandatory for Loan',
      description: 'For taking a loan, it is mandatory to have an RD account.',
    },
  ];

  const loanEligibility = [
    { rdAmount: '₹1,000', loanAmount: 'Up to ₹10,000' },
    { rdAmount: '₹2,000', loanAmount: 'Up to ₹20,000' },
    { rdAmount: '₹3,000', loanAmount: '₹30,000 to ₹40,000' },
  ];

  const canProceed = hasRead && hasAgreed;

  return (
    <Dialog open={open}>
      <DialogContent className="max-w-2xl" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <FileText className="h-5 w-5 text-primary" />
            Rules and Conditions
          </DialogTitle>
          <DialogDescription>
            Please read and accept the following rules and conditions to continue
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="max-h-[50vh] pr-4">
          <div className="space-y-4">
            {/* Rules List */}
            {rules.map((rule, index) => (
              <div
                key={index}
                className="flex gap-3 rounded-lg border bg-card p-4"
              >
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <rule.icon className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">{rule.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">{rule.description}</p>
                </div>
              </div>
            ))}

            {/* Loan Eligibility Table */}
            <div className="rounded-lg border bg-card p-4">
              <h4 className="mb-3 flex items-center gap-2 font-medium text-foreground">
                <IndianRupee className="h-4 w-4 text-primary" />
                Loan Eligibility Based on RD Amount
              </h4>
              <div className="overflow-hidden rounded-md border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium">RD Amount</th>
                      <th className="px-4 py-2 text-left font-medium">Loan Eligibility</th>
                    </tr>
                  </thead>
                  <tbody>
                    {loanEligibility.map((item, index) => (
                      <tr key={index} className="border-t">
                        <td className="px-4 py-2 font-medium text-foreground">{item.rdAmount}</td>
                        <td className="px-4 py-2 text-muted-foreground">{item.loanAmount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </ScrollArea>

        {/* Agreement Checkboxes */}
        <div className="space-y-3 rounded-lg border bg-muted/30 p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="hasRead"
              checked={hasRead}
              onCheckedChange={(checked) => setHasRead(checked === true)}
            />
            <label htmlFor="hasRead" className="text-sm leading-relaxed cursor-pointer">
              I have read and understood all the above rules and conditions.
            </label>
          </div>
          <div className="flex items-start gap-3">
            <Checkbox
              id="hasAgreed"
              checked={hasAgreed}
              onCheckedChange={(checked) => setHasAgreed(checked === true)}
            />
            <label htmlFor="hasAgreed" className="text-sm leading-relaxed cursor-pointer">
              I agree to follow this scheme and I do not have any objection to it.
            </label>
          </div>
        </div>

        <DialogFooter>
          <Button
            onClick={onAgree}
            disabled={!canProceed || isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                Processing...
              </div>
            ) : (
              <>
                <CheckCircle2 className="mr-2 h-4 w-4" />
                I Agree & Continue
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
