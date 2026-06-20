import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { store } from '@/routes/login';
import { motion } from 'framer-motion';
import { Lock, Cpu, Database, ShieldAlert, Fingerprint } from 'lucide-react';
import { useAudio } from '@/hooks/use-audio';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({
    status,
}: Props) {
    const { play } = useAudio();

    const handleHover = () => play('beep', 0.2);
    const handleClick = () => play('click', 0.4);

    return (
        <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 font-mono selection:bg-cyan-500/30 overflow-hidden relative">
            <Head title="Archive Authentication" />
            
            {/* CRT Overlay Effect */}
            <div className="pointer-events-none fixed inset-0 z-50 bg-[radial-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_100%),linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_100%,100%_2px,3px_100%]" />
            
            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-black pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(6,182,212,0.05)_0%,transparent_50%)]" />
                <motion.div 
                    animate={{ 
                        opacity: [0.1, 0.3, 0.1],
                        scale: [1, 1.1, 1]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" 
                />
            </div>

            <div className="scanline pointer-events-none" />
            
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md relative z-10"
            >
                <div className="mb-12 text-center relative">
                    <motion.div 
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="relative mx-auto mb-6 flex h-20 w-20 items-center justify-center pointer-events-none"
                    >
                        <div className="absolute inset-0 rounded-2xl bg-cyan-500/20 blur-xl animate-pulse" />
                        <div className="relative flex h-full w-full items-center justify-center rounded-2xl border border-cyan-500/30 bg-black shadow-[0_0_30px_rgba(6,182,212,0.2)]">
                            <Database className="h-10 w-10 text-cyan-400" />
                        </div>
                    </motion.div>
                    
                    <h1 className="text-3xl font-bold tracking-[0.25em] text-white uppercase relative inline-block group">
                        Archive Access
                        <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-cyan-500 transition-all duration-500 group-hover:w-full" />
                    </h1>
                    <div className="mt-4 flex items-center justify-center gap-3">
                        <div className="h-[1px] w-8 bg-gradient-to-r from-transparent to-cyan-500/30" />
                        <p className="text-[10px] tracking-[0.4em] text-cyan-500/50 uppercase font-bold">Identity Verification Required</p>
                        <div className="h-[1px] w-8 bg-gradient-to-l from-transparent to-cyan-500/30" />
                    </div>
                </div>

                <div className="group rounded-[2rem] border border-white/10 bg-black/40 p-10 backdrop-blur-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden transition-all hover:border-cyan-500/30">
                    {/* Animated Border Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                    
                    {/* Decorative bits */}
                    <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-50 transition-opacity pointer-events-none">
                        <Cpu size={16} className="text-cyan-400 animate-spin-slow" />
                    </div>
                    <div className="absolute bottom-0 left-0 p-4 opacity-20 group-hover:opacity-50 transition-opacity pointer-events-none">
                        <ShieldAlert size={16} className="text-cyan-400" />
                    </div>

                    <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent animate-scan pointer-events-none" />

                    <Form
                        {...store.form()}
                        resetOnSuccess={['password']}
                        className="flex flex-col gap-6 relative z-10"
                    >
                        {({ processing, errors }) => (
                            <>
                                <div className="grid gap-6">
                                    <div className="grid gap-3 group/input">
                                        <Label htmlFor="name" className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-cyan-400 transition-colors flex items-center gap-2">
                                            <Fingerprint size={10} />
                                            Access ID (Username or Email)
                                        </Label>
                                        <Input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            autoFocus
                                            tabIndex={1}
                                            autoComplete="username"
                                            placeholder="DynoLytaSaurus"
                                            onMouseEnter={handleHover}
                                            className="bg-black/40 border-white/10 text-cyan-400 placeholder:text-gray-800 focus:border-cyan-500/50 h-12 rounded-xl transition-all focus:ring-1 focus:ring-cyan-500/20"
                                        />
                                        <InputError message={errors.name} className="text-[10px] font-mono text-red-500/80" />
                                    </div>

                                    <div className="grid gap-3 group/input">
                                        <Label htmlFor="password" className="text-[10px] uppercase tracking-[0.2em] text-gray-500 group-focus-within/input:text-cyan-400 transition-colors flex items-center gap-2">
                                            <Lock size={10} />
                                            Security Key
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            required
                                            tabIndex={2}
                                            autoComplete="current-password"
                                            placeholder="••••••••"
                                            onMouseEnter={handleHover}
                                            className="bg-black/40 border-white/10 text-cyan-400 placeholder:text-gray-800 focus:border-cyan-500/50 h-12 rounded-xl transition-all focus:ring-1 focus:ring-cyan-500/20"
                                        />
                                        <InputError message={errors.password} className="text-[10px] font-mono text-red-500/80" />
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <Checkbox
                                            id="remember"
                                            name="remember"
                                            tabIndex={3}
                                            className="border-white/10 data-[state=checked]:bg-cyan-500 data-[state=checked]:border-cyan-500"
                                        />
                                        <Label htmlFor="remember" className="text-[10px] uppercase tracking-widest text-gray-500">Maintain Session</Label>
                                    </div>

                                    <Button
                                        type="submit"
                                        onMouseEnter={handleHover}
                                        onClick={handleClick}
                                        className="mt-6 w-full bg-cyan-600 hover:bg-cyan-500 text-black font-black tracking-[0.3em] uppercase transition-all h-14 rounded-xl shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_50px_rgba(6,182,212,0.5)] active:scale-95 disabled:opacity-50"
                                        tabIndex={4}
                                        disabled={processing}
                                    >
                                        {processing ? (
                                            <div className="flex items-center gap-3">
                                                <Spinner className="h-4 w-4" />
                                                <span>Verifying...</span>
                                            </div>
                                        ) : 'Authenticate'}
                                    </Button>
                                </div>
                            </>
                        )}
                    </Form>
                </div>

                {status && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="mt-6 text-center text-[10px] font-mono text-cyan-400 uppercase"
                    >
                        {status}
                    </motion.div>
                )}

                <div className="mt-16 flex flex-col items-center gap-4 opacity-30">
                    <div className="flex items-center gap-8">
                        <div className="h-[1px] w-12 bg-white/20" />
                        <p className="text-[8px] tracking-[0.8em] uppercase">Authorized Personnel Only</p>
                        <div className="h-[1px] w-12 bg-white/20" />
                    </div>
                    <div className="text-[8px] tracking-[0.3em] uppercase flex items-center gap-2">
                        <div className="h-1 w-1 rounded-full bg-cyan-500 animate-pulse" />
                        System Status: Operational
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

// Removing layout to have full control over the cinematic look
Login.layout = null;
