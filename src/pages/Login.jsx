import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSwapStore } from '../stores/swapStore';
import { dummyUsers } from '../data/mockItems';
import { UserCircle2, ArrowRight } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useSwapStore();

    const handleLogin = (user) => {
        login(user);
        navigate('/profile');
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 pt-20">
            <div className="max-w-2xl w-full">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-purple-600 mb-4 animate-slide-in">
                        Welcome to 99Dresses
                    </h1>
                    <p className="text-xl text-gray-500">The endless fashion loop starts here.</p>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                    {dummyUsers.map((user, index) => (
                        <button
                            key={user.id}
                            onClick={() => handleLogin(user)}
                            className="group relative glass p-6 rounded-3xl text-left hover:scale-105 transition-all duration-300 hover:shadow-2xl hover:border-rose-300"
                            style={{ animationDelay: `${index * 100}ms` }}
                        >
                            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowRight className="w-5 h-5 text-rose-500" />
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-20 h-20 rounded-full p-1 bg-gradient-to-tr from-rose-300 to-purple-300 mb-4">
                                    <img
                                        src={user.avatar}
                                        alt={user.name}
                                        className="w-full h-full rounded-full object-cover border-2 border-white"
                                    />
                                </div>
                                <h3 className="font-bold text-gray-800 text-lg">{user.name}</h3>
                                <p className="text-sm text-gray-500">{user.handle}</p>

                                <div className="mt-4 flex items-center gap-2 bg-white/50 px-3 py-1 rounded-full text-xs font-semibold text-rose-600">
                                    <UserCircle2 className="w-3 h-3" />
                                    Simulate Session
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Login;
