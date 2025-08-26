import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Building, 
  Globe, 
  Camera,
  Save,
  Download,
  Upload,
  CreditCard,
  Bell,
  Shield,
  Palette,
  Eye
} from 'lucide-react'

// Sample user data
const sampleUser = {
  personalInfo: {
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+234 801 234 5678',
    address: '123 Lagos Street, Victoria Island, Lagos',
    dateOfBirth: '1990-05-15',
    profilePicture: null
  },
  businessInfo: {
    businessName: 'JD Freelance Services',
    businessType: 'Freelancer',
    industry: 'Technology',
    website: 'https://johndoe.dev',
    taxId: 'TIN123456789',
    businessAddress: '456 Business District, Ikoyi, Lagos',
    businessPhone: '+234 802 345 6789',
    businessEmail: 'business@johndoe.dev'
  },
  branding: {
    primaryColor: '#1e40af',
    secondaryColor: '#10b981',
    accentColor: '#f59e0b',
    logo: null,
    companySlogan: 'Professional Freelance Services'
  },
  preferences: {
    currency: 'NGN',
    dateFormat: 'DD/MM/YYYY',
    timezone: 'Africa/Lagos',
    language: 'English',
    emailNotifications: true,
    smsNotifications: false,
    invoiceReminders: true,
    marketingEmails: false
  },
  security: {
    twoFactorEnabled: false,
    lastPasswordChange: '2024-01-01',
    loginHistory: [
      { date: '2024-01-25', location: 'Lagos, Nigeria', device: 'Chrome on Windows' },
      { date: '2024-01-24', location: 'Lagos, Nigeria', device: 'Safari on iPhone' },
      { date: '2024-01-23', location: 'Lagos, Nigeria', device: 'Chrome on Windows' }
    ]
  }
}

export function ProfileSettings() {
  const [user, setUser] = useState(sampleUser)
  const [activeTab, setActiveTab] = useState('personal')
  const [isEditing, setIsEditing] = useState(false)

  const updatePersonalInfo = (field, value) => {
    setUser(prev => ({
      ...prev,
      personalInfo: { ...prev.personalInfo, [field]: value }
    }))
  }

  const updateBusinessInfo = (field, value) => {
    setUser(prev => ({
      ...prev,
      businessInfo: { ...prev.businessInfo, [field]: value }
    }))
  }

  const updateBranding = (field, value) => {
    setUser(prev => ({
      ...prev,
      branding: { ...prev.branding, [field]: value }
    }))
  }

  const updatePreferences = (field, value) => {
    setUser(prev => ({
      ...prev,
      preferences: { ...prev.preferences, [field]: value }
    }))
  }

  const updateSecurity = (field, value) => {
    setUser(prev => ({
      ...prev,
      security: { ...prev.security, [field]: value }
    }))
  }

  const handleSave = () => {
    // Here you would typically save to backend
    setIsEditing(false)
    // Show success message
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Profile Settings</h2>
          <p className="text-gray-600">Manage your account and business information</p>
        </div>
        <div className="mt-4 sm:mt-0 space-x-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>
                <Save className="h-4 w-4 mr-2" />
                Save Changes
              </Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>
              Edit Profile
            </Button>
          )}
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="personal">Personal</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="preferences">Preferences</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        {/* Personal Information */}
        <TabsContent value="personal" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
              <CardDescription>Update your personal details and contact information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Profile Picture */}
              <div className="flex items-center space-x-4">
                <div className="h-20 w-20 bg-gray-200 rounded-full flex items-center justify-center">
                  {user.personalInfo.profilePicture ? (
                    <img 
                      src={user.personalInfo.profilePicture} 
                      alt="Profile" 
                      className="h-20 w-20 rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-8 w-8 text-gray-400" />
                  )}
                </div>
                {isEditing && (
                  <Button variant="outline" size="sm">
                    <Camera className="h-4 w-4 mr-2" />
                    Change Photo
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input
                    id="firstName"
                    value={user.personalInfo.firstName}
                    onChange={(e) => updatePersonalInfo('firstName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input
                    id="lastName"
                    value={user.personalInfo.lastName}
                    onChange={(e) => updatePersonalInfo('lastName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={user.personalInfo.email}
                    onChange={(e) => updatePersonalInfo('email', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={user.personalInfo.phone}
                    onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={user.personalInfo.address}
                  onChange={(e) => updatePersonalInfo('address', e.target.value)}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  value={user.personalInfo.dateOfBirth}
                  onChange={(e) => updatePersonalInfo('dateOfBirth', e.target.value)}
                  disabled={!isEditing}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Business Information */}
        <TabsContent value="business" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Configure your business details for invoices and branding</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    value={user.businessInfo.businessName}
                    onChange={(e) => updateBusinessInfo('businessName', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="businessType">Business Type</Label>
                  <Select 
                    value={user.businessInfo.businessType} 
                    onValueChange={(value) => updateBusinessInfo('businessType', value)}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Freelancer">Freelancer</SelectItem>
                      <SelectItem value="Consultant">Consultant</SelectItem>
                      <SelectItem value="Agency">Agency</SelectItem>
                      <SelectItem value="Startup">Startup</SelectItem>
                      <SelectItem value="Small Business">Small Business</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="industry">Industry</Label>
                  <Select 
                    value={user.businessInfo.industry} 
                    onValueChange={(value) => updateBusinessInfo('industry', value)}
                    disabled={!isEditing}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Technology">Technology</SelectItem>
                      <SelectItem value="Design">Design</SelectItem>
                      <SelectItem value="Marketing">Marketing</SelectItem>
                      <SelectItem value="Consulting">Consulting</SelectItem>
                      <SelectItem value="Education">Education</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                      <SelectItem value="Finance">Finance</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="website">Website</Label>
                  <Input
                    id="website"
                    value={user.businessInfo.website}
                    onChange={(e) => updateBusinessInfo('website', e.target.value)}
                    disabled={!isEditing}
                    placeholder="https://yourwebsite.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="taxId">Tax ID / TIN</Label>
                  <Input
                    id="taxId"
                    value={user.businessInfo.taxId}
                    onChange={(e) => updateBusinessInfo('taxId', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
                <div>
                  <Label htmlFor="businessPhone">Business Phone</Label>
                  <Input
                    id="businessPhone"
                    value={user.businessInfo.businessPhone}
                    onChange={(e) => updateBusinessInfo('businessPhone', e.target.value)}
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="businessEmail">Business Email</Label>
                <Input
                  id="businessEmail"
                  type="email"
                  value={user.businessInfo.businessEmail}
                  onChange={(e) => updateBusinessInfo('businessEmail', e.target.value)}
                  disabled={!isEditing}
                />
              </div>

              <div>
                <Label htmlFor="businessAddress">Business Address</Label>
                <Textarea
                  id="businessAddress"
                  value={user.businessInfo.businessAddress}
                  onChange={(e) => updateBusinessInfo('businessAddress', e.target.value)}
                  disabled={!isEditing}
                  rows={3}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Branding */}
        <TabsContent value="branding" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand Customization</CardTitle>
              <CardDescription>Customize your brand colors and logo for invoices and documents</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Logo Upload */}
              <div>
                <Label>Company Logo</Label>
                <div className="mt-2 flex items-center space-x-4">
                  <div className="h-16 w-16 bg-gray-200 rounded-lg flex items-center justify-center">
                    {user.branding.logo ? (
                      <img 
                        src={user.branding.logo} 
                        alt="Logo" 
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      <Building className="h-6 w-6 text-gray-400" />
                    )}
                  </div>
                  {isEditing && (
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Logo
                    </Button>
                  )}
                </div>
              </div>

              {/* Color Scheme */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="primaryColor">Primary Color</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Input
                      id="primaryColor"
                      type="color"
                      value={user.branding.primaryColor}
                      onChange={(e) => updateBranding('primaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={user.branding.primaryColor}
                      onChange={(e) => updateBranding('primaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="secondaryColor">Secondary Color</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Input
                      id="secondaryColor"
                      type="color"
                      value={user.branding.secondaryColor}
                      onChange={(e) => updateBranding('secondaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={user.branding.secondaryColor}
                      onChange={(e) => updateBranding('secondaryColor', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
                <div>
                  <Label htmlFor="accentColor">Accent Color</Label>
                  <div className="flex items-center space-x-2 mt-1">
                    <Input
                      id="accentColor"
                      type="color"
                      value={user.branding.accentColor}
                      onChange={(e) => updateBranding('accentColor', e.target.value)}
                      disabled={!isEditing}
                      className="w-12 h-10 p-1"
                    />
                    <Input
                      value={user.branding.accentColor}
                      onChange={(e) => updateBranding('accentColor', e.target.value)}
                      disabled={!isEditing}
                      className="flex-1"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="companySlogan">Company Slogan</Label>
                <Input
                  id="companySlogan"
                  value={user.branding.companySlogan}
                  onChange={(e) => updateBranding('companySlogan', e.target.value)}
                  disabled={!isEditing}
                  placeholder="Your company tagline"
                />
              </div>

              {/* Preview */}
              <div className="mt-6">
                <Label>Brand Preview</Label>
                <div className="mt-2 p-4 border rounded-lg" style={{ borderColor: user.branding.primaryColor }}>
                  <div className="flex items-center space-x-3">
                    <div 
                      className="h-12 w-12 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: user.branding.primaryColor }}
                    >
                      <Building className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold" style={{ color: user.branding.primaryColor }}>
                        {user.businessInfo.businessName}
                      </h3>
                      <p className="text-sm text-gray-600">{user.branding.companySlogan}</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Preferences */}
        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Application Preferences</CardTitle>
              <CardDescription>Customize your app experience and notification settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Regional Settings */}
              <div>
                <h4 className="font-medium mb-3">Regional Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select 
                      value={user.preferences.currency} 
                      onValueChange={(value) => updatePreferences('currency', value)}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="NGN">Nigerian Naira (₦)</SelectItem>
                        <SelectItem value="USD">US Dollar ($)</SelectItem>
                        <SelectItem value="EUR">Euro (€)</SelectItem>
                        <SelectItem value="GBP">British Pound (£)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="dateFormat">Date Format</Label>
                    <Select 
                      value={user.preferences.dateFormat} 
                      onValueChange={(value) => updatePreferences('dateFormat', value)}
                      disabled={!isEditing}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Notification Settings */}
              <div>
                <h4 className="font-medium mb-3">Notifications</h4>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-gray-600">Receive important updates via email</p>
                    </div>
                    <Switch
                      checked={user.preferences.emailNotifications}
                      onCheckedChange={(checked) => updatePreferences('emailNotifications', checked)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SMS Notifications</Label>
                      <p className="text-sm text-gray-600">Receive alerts via SMS</p>
                    </div>
                    <Switch
                      checked={user.preferences.smsNotifications}
                      onCheckedChange={(checked) => updatePreferences('smsNotifications', checked)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Invoice Reminders</Label>
                      <p className="text-sm text-gray-600">Automatic reminders for overdue invoices</p>
                    </div>
                    <Switch
                      checked={user.preferences.invoiceReminders}
                      onCheckedChange={(checked) => updatePreferences('invoiceReminders', checked)}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Marketing Emails</Label>
                      <p className="text-sm text-gray-600">Receive product updates and tips</p>
                    </div>
                    <Switch
                      checked={user.preferences.marketingEmails}
                      onCheckedChange={(checked) => updatePreferences('marketingEmails', checked)}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage your account security and privacy</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Password */}
              <div>
                <h4 className="font-medium mb-3">Password</h4>
                <div className="space-y-3">
                  <p className="text-sm text-gray-600">
                    Last changed: {new Date(user.security.lastPasswordChange).toLocaleDateString()}
                  </p>
                  <Button variant="outline">
                    Change Password
                  </Button>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div>
                <h4 className="font-medium mb-3">Two-Factor Authentication</h4>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">
                      Add an extra layer of security to your account
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={user.security.twoFactorEnabled ? "default" : "secondary"}>
                      {user.security.twoFactorEnabled ? "Enabled" : "Disabled"}
                    </Badge>
                    <Button variant="outline" size="sm">
                      {user.security.twoFactorEnabled ? "Disable" : "Enable"}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Login History */}
              <div>
                <h4 className="font-medium mb-3">Recent Login Activity</h4>
                <div className="space-y-3">
                  {user.security.loginHistory.map((login, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{login.device}</p>
                        <p className="text-sm text-gray-600">{login.location}</p>
                      </div>
                      <p className="text-sm text-gray-600">
                        {new Date(login.date).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Data Export */}
              <div>
                <h4 className="font-medium mb-3">Data Management</h4>
                <div className="space-y-3">
                  <Button variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export My Data
                  </Button>
                  <p className="text-sm text-gray-600">
                    Download a copy of all your data stored in SageSync
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

