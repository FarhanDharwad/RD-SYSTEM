import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { useAuth } from '../../contexts/AuthContext';
import { api } from '../../api/api';

import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';

import { useToast } from '../../hooks/use-toast';

import { ArrowLeft, User, Pencil, Save, X, Landmark, LogOut, Users } from 'lucide-react';


export default function MyProfile() {
  const { user, login, logout } = useAuth();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    address: user?.address || '',
    mobile: user?.mobile || '',
    gender: user?.gender || 'Male',
    dob: user?.dob || '',
    occupation: user?.occupation || '',
    nomineeName: user?.nomineeName || '',
    nomineeAddress: user?.nomineeAddress || '',
    nomineeAadhaar: user?.nomineeAadhaar || '',
    nomineePan: user?.nomineePan || '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName,
        address: user.address,
        mobile: user.mobile,
        gender: user.gender,
        dob: user.dob,
        occupation: user.occupation,
        nomineeName: user.nomineeName,
        nomineeAddress: user.nomineeAddress,
        nomineeAadhaar: user.nomineeAadhaar,
        nomineePan: user.nomineePan,
      });
    }
  }, [user]);

  const handleSave = async () => {
    if (!user) return;

    if (formData.mobile.length !== 10) {
      toast({
        variant: 'destructive',
        title: 'Invalid Mobile',
        description: 'Mobile number must be 10 digits',
      });
      return;
    }

    setIsLoading(true);
    try {
      const updatedUser = await api.updateUser(user.id, {
        fullName: formData.fullName,
        address: formData.address,
        mobile: formData.mobile,
        gender: formData.gender,
        dob: formData.dob,
        occupation: formData.occupation,
        nomineeName: formData.nomineeName,
        nomineeAddress: formData.nomineeAddress,
        nomineeAadhaar: formData.nomineeAadhaar,
        nomineePan: formData.nomineePan,
      });

      login(updatedUser);
      setIsEditing(false);
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been updated successfully.',
      });
    } catch {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update profile. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    if (user) {
      setFormData({
        fullName: user.fullName,
        address: user.address,
        mobile: user.mobile,
        gender: user.gender,
        dob: user.dob,
        occupation: user.occupation,
        nomineeName: user.nomineeName,
        nomineeAddress: user.nomineeAddress,
        nomineeAadhaar: user.nomineeAadhaar,
        nomineePan: user.nomineePan,
      });
    }
    setIsEditing(false);
  };

  const ReadOnlyField = ({ label, value }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="rounded-md border bg-muted/50 px-3 py-2 text-sm">
        {value || '-'}
      </div>
    </div>
  );

  const EditableField = ({ 
    label, 
    id, 
    value, 
    onChange, 
    placeholder,
    maxLength 
  }) => (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {isEditing ? (
        <Input
          id={id}
          value={value}
          onChange={(e) => onChange(maxLength ? e.target.value.slice(0, maxLength) : e.target.value)}
          placeholder={placeholder}
        />
      ) : (
        <div className="rounded-md border bg-muted/50 px-3 py-2 text-sm">
          {value || '-'}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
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
            <span className="text-sm text-muted-foreground">
              Welcome, <span className="font-medium text-foreground">{user?.fullName}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Link to="/user" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </div>

        <div className="mx-auto max-w-2xl space-y-6">
          {/* Personal Information Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                    <User className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Your personal details</CardDescription>
                  </div>
                </div>
                {!isEditing && (
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <EditableField
                  label="Full Name"
                  id="fullName"
                  value={formData.fullName}
                  onChange={(value) => setFormData({ ...formData, fullName: value })}
                  placeholder="Enter your full name"
                />

                <ReadOnlyField 
                  label="Aadhaar Number" 
                  value={user?.aadhaarNo?.replace(/(\d{4})/g, '$1 ').trim()} 
                />

                <EditableField
                  label="Mobile Number"
                  id="mobile"
                  value={formData.mobile}
                  onChange={(value) => setFormData({ ...formData, mobile: value.replace(/\D/g, '') })}
                  placeholder="Enter 10-digit mobile"
                  maxLength={10}
                />

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  {isEditing ? (
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <div className="rounded-md border bg-muted/50 px-3 py-2 text-sm">
                      {user?.gender}
                    </div>
                  )}
                </div>

                <EditableField
                  label="Date of Birth"
                  id="dob"
                  value={formData.dob}
                  onChange={(value) => setFormData({ ...formData, dob: value })}
                  placeholder="YYYY-MM-DD"
                />

                <EditableField
                  label="Address"
                  id="address"
                  value={formData.address}
                  onChange={(value) => setFormData({ ...formData, address: value })}
                  placeholder="Enter your address"
                />

                <EditableField
                  label="Occupation"
                  id="occupation"
                  value={formData.occupation}
                  onChange={(value) => setFormData({ ...formData, occupation: value })}
                  placeholder="Enter your occupation"
                />

                <ReadOnlyField label="Role" value={user?.role} />
              </div>
            </CardContent>
          </Card>

          {/* Nominee Information Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                  <Users className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <CardTitle>Nominee Information</CardTitle>
                  <CardDescription>Details of your nominated person</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                <EditableField
                  label="Nominee Name"
                  id="nomineeName"
                  value={formData.nomineeName}
                  onChange={(value) => setFormData({ ...formData, nomineeName: value })}
                  placeholder="Enter nominee name"
                />

                <EditableField
                  label="Nominee Address"
                  id="nomineeAddress"
                  value={formData.nomineeAddress}
                  onChange={(value) => setFormData({ ...formData, nomineeAddress: value })}
                  placeholder="Enter nominee address"
                />

                <EditableField
                  label="Nominee Aadhaar"
                  id="nomineeAadhaar"
                  value={formData.nomineeAadhaar}
                  onChange={(value) => setFormData({ ...formData, nomineeAadhaar: value.replace(/\D/g, '') })}
                  placeholder="Enter 12-digit Aadhaar"
                  maxLength={12}
                />

                <EditableField
                  label="Nominee PAN"
                  id="nomineePan"
                  value={formData.nomineePan}
                  onChange={(value) => setFormData({ ...formData, nomineePan: value.toUpperCase() })}
                  placeholder="Enter PAN number"
                  maxLength={10}
                />
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          {isEditing && (
            <div className="flex gap-3">
              <Button onClick={handleSave} disabled={isLoading} className="flex-1">
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                    Saving...
                  </div>
                ) : (
                  <>
                    <Save className="mr-2 h-4 w-4" />
                    Save Changes
                  </>
                )}
              </Button>
              <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
                <X className="mr-2 h-4 w-4" />
                Cancel
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
