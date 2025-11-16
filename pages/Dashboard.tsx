
import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/Card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/Table';
import type { StatCard } from '../types';
import { mockUsers } from '../data/mockData';
import { DollarSign, Users, ShoppingBag, ArrowUp, ArrowDown } from 'lucide-react';

const salesData = [
  { name: 'Jan', sales: 4000, revenue: 2400 },
  { name: 'Feb', sales: 3000, revenue: 1398 },
  { name: 'Mar', sales: 5000, revenue: 9800 },
  { name: 'Apr', sales: 4780, revenue: 3908 },
  { name: 'May', sales: 5890, revenue: 4800 },
  { name: 'Jun', sales: 4390, revenue: 3800 },
];

const overviewData = [
    { name: 'Week 1', users: 120 },
    { name: 'Week 2', users: 180 },
    { name: 'Week 3', users: 150 },
    { name: 'Week 4', users: 210 },
    { name: 'Week 5', users: 250 },
    { name: 'Week 6', users: 230 },
    { name: 'Week 7', users: 290 },
];

const StatCardComponent: React.FC<{ card: StatCard }> = ({ card }) => {
    const ChangeIcon = card.changeType === 'increase' ? ArrowUp : ArrowDown;
    const changeColor = card.changeType === 'increase' ? 'text-green-500' : 'text-red-500';

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
                <card.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{card.value}</div>
                <p className={`text-xs text-muted-foreground flex items-center ${changeColor}`}>
                    <ChangeIcon className="h-3 w-3 mr-1" />
                    {card.change} from last month
                </p>
            </CardContent>
        </Card>
    );
};

const Dashboard: React.FC = () => {
    const statCards: StatCard[] = [
        { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', changeType: 'increase', icon: DollarSign },
        { title: 'New Users', value: '+2,350', change: '+180.1%', changeType: 'increase', icon: Users },
        { title: 'Sales', value: '+12,234', change: '+19%', changeType: 'increase', icon: ShoppingBag },
        { title: 'Active Now', value: '573', change: '-2.5%', changeType: 'decrease', icon: Users },
    ];
    
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {statCards.map((card, index) => <StatCardComponent key={index} card={card} />)}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
                <Card className="lg:col-span-4">
                    <CardHeader>
                        <CardTitle>Sales Overview</CardTitle>
                        <CardDescription>A summary of sales and revenue for the last 6 months.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full">
                        <ResponsiveContainer>
                            <BarChart data={salesData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border" />
                                <XAxis dataKey="name" className="text-xs" />
                                <YAxis className="text-xs" />
                                <Tooltip cursor={{ fill: 'hsla(var(--accent))' }} contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                                <Legend wrapperStyle={{fontSize: '0.8rem'}} />
                                <Bar dataKey="sales" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                                <Bar dataKey="revenue" fill="hsl(var(--secondary-foreground))" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                 <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>User Growth</CardTitle>
                        <CardDescription>Weekly new user sign-ups.</CardDescription>
                    </CardHeader>
                     <CardContent className="h-[300px] w-full">
                        <ResponsiveContainer>
                            <LineChart data={overviewData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border"/>
                                <XAxis dataKey="name" className="text-xs"/>
                                <YAxis className="text-xs"/>
                                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                                <Line type="monotone" dataKey="users" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 8 }}/>
                            </LineChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Recent Logins</CardTitle>
                </CardHeader>
                <CardContent>
                     <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Last Login</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {mockUsers.slice(0, 5).map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center">
                                            <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-full mr-3" />
                                            <span>{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>{user.role}</TableCell>
                                    <TableCell>{user.lastLogin}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default Dashboard;
