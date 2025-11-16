
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mountain, Eye, EyeOff } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { useAuth } from '../App';

const Register: React.FC = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            await register(name, email, password);
            navigate('/');
        } catch (err) {
            setError('Failed to create account. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };
    
    return (
        <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
             <div className="hidden lg:block bg-muted">
                <img
                    src="https://picsum.photos/seed/register/1920/1080"
                    alt="Image"
                    className="h-full w-full object-cover dark:brightness-[0.3]"
                />
            </div>
            <div className="flex items-center justify-center py-12">
                <Card className="w-full max-w-sm border-0 lg:border shadow-none lg:shadow">
                    <CardHeader className="text-center">
                        <Mountain className="mx-auto h-10 w-10 text-primary mb-4" />
                        <CardTitle className="text-3xl font-bold">Create an Account</CardTitle>
                        <CardDescription>Enter your information to get started.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="fullName" className="block text-sm font-medium text-muted-foreground mb-2">Full Name</label>
                                <Input id="fullName" type="text" placeholder="John Doe" required value={name} onChange={e => setName(e.target.value)} disabled={isLoading} />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">Email</label>
                                <Input id="email" type="email" placeholder="m@example.com" required value={email} onChange={e => setEmail(e.target.value)} disabled={isLoading} />
                            </div>
                            <div className="relative">
                                <label htmlFor="password" className="block text-sm font-medium text-muted-foreground mb-2">Password</label>
                                <Input id="password" type={showPassword ? "text" : "password"} required value={password} onChange={e => setPassword(e.target.value)} disabled={isLoading} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-10 text-muted-foreground">
                                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                </button>
                            </div>
                            {error && <p className="text-sm text-destructive">{error}</p>}
                            <Button className="w-full" type="submit" disabled={isLoading}>
                               {isLoading ? 'Creating Account...' : 'Create Account'}
                            </Button>
                        </form>
                        <div className="mt-4 text-center text-sm text-muted-foreground">
                            Already have an account? <Link to="/login" className="text-primary hover:underline font-semibold">Sign in</Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default Register;
