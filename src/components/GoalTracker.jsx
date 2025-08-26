import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  Plus, 
  Target, 
  Calendar,
  DollarSign,
  TrendingUp,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  AlertCircle
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

// Sample goals data
const sampleGoals = [
  {
    id: 1,
    title: 'Monthly Income Target',
    description: 'Reach ₦50,000 monthly income from freelance work',
    targetAmount: 50000,
    currentAmount: 45231,
    category: 'income',
    deadline: '2024-02-29',
    status: 'active',
    createdAt: '2024-01-01',
    milestones: [
      { amount: 10000, date: '2024-01-07', achieved: true },
      { amount: 25000, date: '2024-01-15', achieved: true },
      { amount: 40000, date: '2024-01-22', achieved: true },
      { amount: 50000, date: '2024-01-31', achieved: false }
    ]
  },
  {
    id: 2,
    title: 'Emergency Fund',
    description: 'Build an emergency fund for unexpected expenses',
    targetAmount: 100000,
    currentAmount: 75000,
    category: 'savings',
    deadline: '2024-06-30',
    status: 'active',
    createdAt: '2024-01-01',
    milestones: [
      { amount: 25000, date: '2024-01-31', achieved: true },
      { amount: 50000, date: '2024-02-29', achieved: true },
      { amount: 75000, date: '2024-03-31', achieved: true },
      { amount: 100000, date: '2024-06-30', achieved: false }
    ]
  },
  {
    id: 3,
    title: 'Business Equipment',
    description: 'Save for new laptop and professional camera',
    targetAmount: 80000,
    currentAmount: 25000,
    category: 'equipment',
    deadline: '2024-05-31',
    status: 'active',
    createdAt: '2024-01-01',
    milestones: [
      { amount: 20000, date: '2024-02-15', achieved: true },
      { amount: 40000, date: '2024-03-15', achieved: false },
      { amount: 60000, date: '2024-04-15', achieved: false },
      { amount: 80000, date: '2024-05-31', achieved: false }
    ]
  },
  {
    id: 4,
    title: 'Vacation Fund',
    description: 'Save for a well-deserved vacation',
    targetAmount: 150000,
    currentAmount: 150000,
    category: 'personal',
    deadline: '2024-03-31',
    status: 'completed',
    createdAt: '2023-10-01',
    milestones: [
      { amount: 50000, date: '2023-12-31', achieved: true },
      { amount: 100000, date: '2024-02-15', achieved: true },
      { amount: 150000, date: '2024-03-31', achieved: true }
    ]
  }
]

const goalCategories = [
  { value: 'income', label: 'Income', color: '#10b981' },
  { value: 'savings', label: 'Savings', color: '#1e40af' },
  { value: 'equipment', label: 'Equipment', color: '#f59e0b' },
  { value: 'personal', label: 'Personal', color: '#8b5cf6' }
]

const statusColors = {
  active: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  paused: 'bg-yellow-100 text-yellow-800',
  overdue: 'bg-red-100 text-red-800'
}

export function GoalTracker() {
  const [goals, setGoals] = useState(sampleGoals)
  const [isAddingGoal, setIsAddingGoal] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState(null)
  const [newGoal, setNewGoal] = useState({
    title: '',
    description: '',
    targetAmount: '',
    category: '',
    deadline: '',
    currentAmount: 0
  })

  const activeGoals = goals.filter(goal => goal.status === 'active')
  const completedGoals = goals.filter(goal => goal.status === 'completed')
  const totalTargetAmount = activeGoals.reduce((sum, goal) => sum + goal.targetAmount, 0)
  const totalCurrentAmount = activeGoals.reduce((sum, goal) => sum + goal.currentAmount, 0)
  const overallProgress = totalTargetAmount > 0 ? (totalCurrentAmount / totalTargetAmount) * 100 : 0

  // Progress data for chart
  const progressData = [
    { month: 'Jan', progress: 15 },
    { month: 'Feb', progress: 32 },
    { month: 'Mar', progress: 48 },
    { month: 'Apr', progress: 65 },
    { month: 'May', progress: 78 },
    { month: 'Jun', progress: 85 }
  ]

  const handleAddGoal = () => {
    if (newGoal.title && newGoal.targetAmount && newGoal.category && newGoal.deadline) {
      const goal = {
        id: Date.now(),
        ...newGoal,
        targetAmount: parseFloat(newGoal.targetAmount),
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        milestones: []
      }
      setGoals(prev => [goal, ...prev])
      setNewGoal({
        title: '',
        description: '',
        targetAmount: '',
        category: '',
        deadline: '',
        currentAmount: 0
      })
      setIsAddingGoal(false)
    }
  }

  const updateGoalProgress = (goalId, amount) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { 
            ...goal, 
            currentAmount: Math.min(amount, goal.targetAmount),
            status: amount >= goal.targetAmount ? 'completed' : goal.status
          } 
        : goal
    ))
  }

  const deleteGoal = (goalId) => {
    setGoals(prev => prev.filter(goal => goal.id !== goalId))
  }

  const getGoalStatus = (goal) => {
    if (goal.status === 'completed') return 'completed'
    if (new Date(goal.deadline) < new Date() && goal.currentAmount < goal.targetAmount) return 'overdue'
    return goal.status
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-600" />
      default:
        return <Clock className="h-4 w-4 text-blue-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Financial Goals</h2>
          <p className="text-gray-600">Track your progress towards financial targets</p>
        </div>
        <Dialog open={isAddingGoal} onOpenChange={setIsAddingGoal}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new financial goal to track your progress.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={newGoal.title}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Enter goal title"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newGoal.description}
                  onChange={(e) => setNewGoal(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your goal"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="targetAmount">Target Amount (₦)</Label>
                  <Input
                    id="targetAmount"
                    type="number"
                    value={newGoal.targetAmount}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, targetAmount: e.target.value }))}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="deadline">Deadline</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={newGoal.deadline}
                    onChange={(e) => setNewGoal(prev => ({ ...prev, deadline: e.target.value }))}
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="category">Category</Label>
                <Select value={newGoal.category} onValueChange={(value) => setNewGoal(prev => ({ ...prev, category: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {goalCategories.map(category => (
                      <SelectItem key={category.value} value={category.value}>
                        {category.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsAddingGoal(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddGoal}>
                  Create Goal
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Goals</p>
                <p className="text-2xl font-bold">{activeGoals.length}</p>
              </div>
              <Target className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">{completedGoals.length}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Target</p>
                <p className="text-2xl font-bold">₦{totalTargetAmount.toLocaleString()}</p>
              </div>
              <DollarSign className="h-8 w-8 text-orange-500" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Progress</p>
                <p className="text-2xl font-bold">{overallProgress.toFixed(1)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Goal Progress Over Time</CardTitle>
          <CardDescription>Track your overall progress towards all goals</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={progressData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `${value}%`} />
              <Line type="monotone" dataKey="progress" stroke="#1e40af" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {goals.map((goal) => {
          const progress = (goal.currentAmount / goal.targetAmount) * 100
          const status = getGoalStatus(goal)
          const categoryColor = goalCategories.find(cat => cat.value === goal.category)?.color || '#6b7280'
          
          return (
            <Card key={goal.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      {getStatusIcon(status)}
                    </div>
                    <CardDescription className="mt-1">{goal.description}</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge className={statusColors[status]}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-gray-600">
                        ₦{goal.currentAmount.toLocaleString()} / ₦{goal.targetAmount.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between items-center mt-1">
                      <span className="text-xs text-gray-500">{progress.toFixed(1)}% complete</span>
                      <span className="text-xs text-gray-500">
                        ₦{(goal.targetAmount - goal.currentAmount).toLocaleString()} remaining
                      </span>
                    </div>
                  </div>

                  {/* Goal Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span>Due: {new Date(goal.deadline).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div 
                        className="h-3 w-3 rounded-full" 
                        style={{ backgroundColor: categoryColor }}
                      ></div>
                      <span>{goalCategories.find(cat => cat.value === goal.category)?.label}</span>
                    </div>
                  </div>

                  {/* Update Progress */}
                  {status === 'active' && (
                    <div className="flex items-center space-x-2">
                      <Input
                        type="number"
                        placeholder="Update amount"
                        className="flex-1"
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            const amount = parseFloat(e.target.value)
                            if (amount >= 0) {
                              updateGoalProgress(goal.id, amount)
                              e.target.value = ''
                            }
                          }
                        }}
                      />
                      <Button size="sm" variant="outline">
                        Update
                      </Button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex justify-end space-x-2">
                    <Button size="sm" variant="ghost">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      onClick={() => deleteGoal(goal.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {goals.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Target className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No Goals Yet</h3>
            <p className="text-gray-600 mb-4">Start by creating your first financial goal to track your progress.</p>
            <Button onClick={() => setIsAddingGoal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

