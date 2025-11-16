
import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, Legend, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/Card';

const trafficData = [
  { name: '00:00', uv: 4000 },
  { name: '03:00', uv: 3000 },
  { name: '06:00', uv: 2000 },
  { name: '09:00', uv: 2780 },
  { name: '12:00', uv: 1890 },
  { name: '15:00', uv: 2390 },
  { name: '18:00', uv: 3490 },
  { name: '21:00', uv: 3800 },
];

const deviceData = [
  { name: 'Desktop', value: 400 },
  { name: 'Mobile', value: 300 },
  { name: 'Tablet', value: 300 },
];
const COLORS = ['hsl(var(--primary))', 'hsl(var(--secondary-foreground))', 'hsl(var(--muted-foreground))'];


const categoryData = [
  { subject: 'Electronics', A: 120, B: 110, fullMark: 150 },
  { subject: 'Music', A: 98, B: 130, fullMark: 150 },
  { subject: 'Furniture', A: 86, B: 130, fullMark: 150 },
  { subject: 'Groceries', A: 99, B: 100, fullMark: 150 },
  { subject: 'Sports', A: 85, B: 90, fullMark: 150 },
  { subject: 'Fashion', A: 65, B: 85, fullMark: 150 },
];

const Analytics: React.FC = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Analytics</h1>
            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Website Traffic</CardTitle>
                        <CardDescription>User visits over a 24-hour period.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full">
                        <ResponsiveContainer>
                            <AreaChart data={trafficData}>
                                <defs>
                                    <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} className="stroke-border"/>
                                <XAxis dataKey="name" className="text-xs"/>
                                <YAxis className="text-xs"/>
                                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                                <Area type="monotone" dataKey="uv" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorUv)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Device Usage</CardTitle>
                        <CardDescription>Breakdown of user devices.</CardDescription>
                    </CardHeader>
                    <CardContent className="h-[300px] w-full flex items-center justify-center">
                        <ResponsiveContainer>
                            <PieChart>
                                <Pie
                                    data={deviceData}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                >
                                    {deviceData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                            </PieChart>
                        </ResponsiveContainer>
                    </CardContent>
                </Card>
            </div>
             <Card>
                <CardHeader>
                    <CardTitle>Sales by Category</CardTitle>
                    <CardDescription>Comparison of sales performance across different product categories.</CardDescription>
                </CardHeader>
                <CardContent className="h-[400px] w-full flex items-center justify-center">
                    <ResponsiveContainer>
                        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={categoryData}>
                          <PolarGrid className="stroke-border" />
                          <PolarAngleAxis dataKey="subject" className="text-xs" />
                          <PolarRadiusAxis className="text-xs" />
                          <Radar name="This Month" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                          <Radar name="Last Month" dataKey="B" stroke="hsl(var(--muted-foreground))" fill="hsl(var(--muted-foreground))" fillOpacity={0.6} />
                          <Legend wrapperStyle={{fontSize: '0.8rem'}} />
                           <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))' }}/>
                        </RadarChart>
                    </ResponsiveContainer>
                </CardContent>
            </Card>
        </div>
    );
};

export default Analytics;
