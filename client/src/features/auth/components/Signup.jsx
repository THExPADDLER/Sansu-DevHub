import { useState, useContext } from 'react';
import { AuthContext } from '../../../context/auth-context';
import api from '../../../api/axios';
import { useNavigate, Link } from 'react-router';
import { toast } from 'react-hot-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
// ❌ ThemeToggle import hata diya hai yahan se
import { Eye, EyeOff, Loader2 } from "lucide-react"; 
import { FaGithub } from 'react-icons/fa';

const Signup = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleGithubLogin = () => {
        const backendUrl = import.meta.env.VITE_API_URL;
        window.location.href = `${backendUrl}/auth/github`;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return;

        setIsSubmitting(true);
        const loadingToast = toast.loading('Creating account...');
        try {
            const { data } = await api.post('/auth/register', formData);
            setUser(data.user);
            toast.success('Account created successfully! 🎉', { id: loadingToast });
            navigate('/');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Registration failed', { id: loadingToast });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="w-full max-w-md"> {/* 🚀 Clean layout classes */}
            <Card className="glass-panel motion-card rounded-xl transition-colors duration-200">
                <CardHeader className="space-y-1 text-center pt-6">
                    <CardTitle className="text-3xl font-black tracking-tight text-slate-950 dark:text-white">
                        Create an account
                    </CardTitle>
                    <CardDescription className="text-sm text-slate-500 dark:text-slate-400">
                        Enter your details to create your DevHub profile
                    </CardDescription>
                </CardHeader>
                
                <CardContent className="space-y-4">
                    <Button 
                        onClick={handleGithubLogin} 
                        variant="outline" 
                        className="flex w-full items-center justify-center gap-2 border-slate-900/10 bg-white/70 dark:border-white/10 dark:bg-white/5 dark:text-slate-100 dark:hover:bg-white/10"
                    >
                        <FaGithub size={18} />
                        Sign up with GitHub
                    </Button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-slate-200 dark:border-slate-800" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-white px-2 text-slate-500 dark:bg-slate-900 dark:text-slate-400 transition-colors duration-200">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300">Full Name</label>
                            <Input
                                type="text"
                                name="name"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="h-11 rounded-lg border-slate-900/10 bg-white/75 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300">Email</label>
                            <Input
                                type="email"
                                name="email"
                                placeholder="name@example.com"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="h-11 rounded-lg border-slate-900/10 bg-white/75 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
                            />
                        </div>
                        
                        <div className="space-y-2">
                            <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300">Password</label>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                    className="h-11 rounded-lg border-slate-900/10 bg-white/75 pr-10 dark:border-white/10 dark:bg-[#070b16]/80 dark:text-slate-100"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition-colors hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-400 dark:hover:text-slate-100"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>
                        
                        <Button type="submit" className="w-full bg-slate-950 text-white shadow-lg shadow-teal-500/15 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200" disabled={isSubmitting}>
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="animate-spin mr-2" size={16} />
                                    Creating account...
                                </>
                            ) : (
                                "Sign up with Email"
                            )}
                        </Button>
                    </form>
                </CardContent>

                <CardFooter className="flex justify-center pb-6">
                    <p className="text-center text-sm text-slate-600 dark:text-slate-400">
                        Already have an account? <Link to="/login" className="text-primary hover:underline font-medium">Login</Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
};

export default Signup;
