
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mountain, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../App';

const Login: React.FC = () => {
    const [email, setEmail] = useState('john.doe@example.com'); // Pre-fill for demo
    const [password, setPassword] = useState('password123'); // Pre-fill for demo
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Invalid credentials. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
            <div className="flex items-center justify-center py-12">
                <Card className="w-full max-w-sm border-0 lg:border shadow-none lg:shadow">
                    <CardHeader className="text-center">
                        <Mountain className="mx-auto h-10 w-10 text-primary mb-4" />
                        <CardTitle className="text-3xl font-bold">Welcome Back</CardTitle>
                        <CardDescription>Enter your credentials to access your dashboard.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                                <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={e => setEmail(e.target.value)} disabled={isLoading} />
                            </div>
                            <div className="relative">
                                <div className="flex items-center justify-between mb-2">
                                  <label htmlFor="password" className="block text-sm font-medium text-muted-foreground">Password</label>
                                  <Link to="#" className="text-sm text-primary hover:underline">Forgot password?</Link>
                                </div>
                                <Input id="password" type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} disabled={isLoading} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-10 text-muted-foreground">
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {error && <p className="text-sm text-destructive">{error}</p>}
                            <Button className="w-full" type="submit" disabled={isLoading}>
                                {isLoading ? 'Signing In...' : 'Sign In'}
                            </Button>
                        </form>
                        <div className="mt-4 text-center text-sm text-muted-foreground">
                            Don't have an account? <Link to="/register" className="text-primary hover:underline font-semibold">Sign up</Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
            <div className="hidden lg:block bg-muted">
                <img
                    src="https://picsum.photos/seed/dashboard/1920/1080"
                    alt="Image"
                    className="h-full w-full object-cover dark:brightness-[0.3]"
                />
            </div>
        </div>
    );
};

export default Login;
