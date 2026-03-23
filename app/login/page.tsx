"use client";
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Lottie from 'lottie-react';
import loaderAnimation from '../../public/load_react.json';
import { signIn } from 'next-auth/react';
import logo from '../../public/Logo.svg';
import google_logo from '../../public/Google-logo.svg';
import slide1 from '../../public/slide1.svg';

export default function LoginPage(){
    const [isLoading, setIsLoading] = useState(true);
    const [isLoaded, setIsLoaded] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const [flipState, setFlipState] = useState('idle');

    const [isGoogleLoading, setIsGoogleLoading] = useState(false);
    const [isFormLoading, setIsFormLoading] = useState(false); 

    const isAnyLoading = isGoogleLoading || isFormLoading;

    //Manejo del tiempo de los efectos
    useEffect(() => {
        const timerLoader = setTimeout(() => {
            setIsLoading(false);
        }, 1200);

        const timerBg = setTimeout(() => {
            setIsLoaded(true);
        }, 1400);
        
        const timerForm = setTimeout(() => {
            setShowForm(true);
        }, 2000);

        return () => {
            clearTimeout(timerLoader);
            clearTimeout(timerBg);
            clearTimeout(timerForm);
        };
    }, []);

    //Manejo de efectos 
    const toggleSection = () => {
        if(isAnyLoading) return;

        if (window.innerWidth <= 768) {
            setFlipState('out');
            setTimeout(() => {
                setIsLogin(!isLogin);
                setFlipState('in');
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => {
                        setFlipState('idle');
                    });
                });
            }, 300); 
        } else {
            setShowForm(false);
            setIsLogin(!isLogin);
            setTimeout(() => {
                setShowForm(true);
            }, 700); 
        }
    };

    //Maneja el envío al Auth de google
    const handleGoogleSignIn = async () => {
        setIsGoogleLoading(true); 
        await signIn('google', { callbackUrl: '/dashboard' });
    };

    const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        console.log("como debe ser: "+formData);
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirm-password') as string;
        setIsFormLoading(true);

        // AQUÍ simulamos una espera de 2 segundos (luego lo cambiaremos por la conexión real a tu base de datos)
        setTimeout(() => {
            setIsFormLoading(false); // Apagamos la animación para que veas cómo funciona
            // alert("¡Formulario procesado!");
        }, 2000);
    };

    return (
        <main className='h-[100dvh] flex overflow-hidden bg-[#141D35] relative'>

            <div 
                className={`absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#fff] transition-opacity duration-700 ease-in-out ${
                    isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
            >
                <div className="w-64 h-64"> 
                    <Lottie 
                        animationData={loaderAnimation} 
                        loop={true} 
                        autoplay={true} 
                    />
                </div>
            </div>
            
            <div className={`hidden lg:block absolute top-0 h-[100dvh] transition-all duration-[700ms] ease-in-out z-0 ${
                    !isLoaded ? 'w-full right-0' : 
                    isLogin ? 'w-[65%] right-0' : 'w-[65%] right-[35%]'
                }`}>
                <Image 
                    src={slide1} 
                    alt='background'
                    fill 
                    className="object-cover object-right scale-[1.02]" 
                    priority
                    unoptimized
                />
            </div>

            <section 
                className={`flex flex-col justify-center items-center w-full lg:w-[35%] bg-[#141D35] absolute top-0 h-[100dvh] z-10 transition-all duration-[700ms] ease-in-out [perspective:1000px] ${
                    isLogin ? 'left-0' : 'left-0 lg:left-[65%]'
                }`}
            >

                <div className={`w-full max-w-sm sm:max-w-md md:max-w-xl lg:max-w-none transition-all
                    ${flipState === 'out' ? 'duration-300 ease-in [transform:rotateY(90deg)] opacity-0' : ''}
                    ${flipState === 'in' ? 'duration-0 [transform:rotateY(-90deg)] opacity-0' : ''}
                    ${flipState === 'idle' && !showForm ? 'duration-300 ease-in opacity-0 translate-y-12 max-sm:translate-y-0 max-sm:opacity-100' : ''}
                    ${flipState === 'idle' && showForm ? 'duration-500 ease-out [transform:rotateY(0deg)] opacity-100 translate-y-0' : ''}
                `}>
                    <div className="p-8 lg:px-[10%] h-[10%]">
                        <Image src={logo} alt="logo" className='mb-2 opacity-90 w-20' width={100}/>
                    </div>
                    
                    <div className="flex flex-col justify-center lg:h-[90%]">
                        <div className="flex flex-col justify-center px-8 py-8 lg:py-2 lg:px-[10%]">
                            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight lg:mb-5 text-white transition-all duration-500">
                                {isLogin ? 'BIENVENID@' : 'CREAR CUENTA'}
                            </h1>
                        </div>
                        
                        <form className="flex flex-col gap-5 lg:gap-4 px-8 lg:px-[10%]" onSubmit={handleFormSubmit}>
                            <div className="flex flex-col gap-2">
                                <label className='tracking-wide text-sm lg:text-base text-white/90' htmlFor="email">
                                    {isLogin ? 'USUARIO' : 'CORREO ELECTRÓNICO'}
                                </label>
                                <div className="flex items-center bg-transparent border border-[#1E61B4] rounded-lg px-4 py-3 focus-within:border-[#1E61B4] focus-within:shadow-[0_0_10px_rgba(41,128,236,0.2)] transition-all">
                                    <svg className="w-5 h-5 opacity-60 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                                    </svg>
                                    <input 
                                        type={isLogin ? "text" : "email"}
                                        id="email"
                                        className='peer w-full bg-transparent border-b-2 border-[#1E61B4] mx-2 py-1 lg:py-2 placeholder-transparent focus:outline-none focus:border-[#1E61B4] transition-colors outline-none text-white'
                                        name="email"
                                        placeholder={isLogin ? "Ingresa el usuario" : "Ingresa el correo electrónico"}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col gap-2">
                                <label className='text-sm lg:text-base text-white/90' htmlFor="password">CONTRASEÑA</label>
                                <div className="flex items-center bg-transparent border border-[#2E3C63] rounded-lg px-4 py-3 focus-within:border-[#2980EC] focus-within:shadow-[0_0_10px_rgba(41,128,236,0.2)] transition-all">
                                    <svg className="w-5 h-5 opacity-60 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                    </svg>
                                    <input 
                                        type="password"
                                        id="password"
                                        className="peer w-full bg-transparent border-b-2 border-[#2E3C63] mx-2 py-1 lg:py-2 placeholder-transparent focus:outline-none focus:border-[#2980EC] transition-colors text-white"
                                        name="password"
                                        placeholder="Ingresa la contraseña"
                                        required
                                    />
                                </div>
                            </div>

                            {!isLogin && (
                                <div className="flex flex-col gap-2 animate-in fade-in slide-in-from-top-4 duration-500">
                                    <label className='tracking-wide text-sm lg:text-base text-white/80' htmlFor="confirm-password">CONFIRMAR CONTRASEÑA</label>
                                    <div className="flex items-center bg-transparent border border-[#2E3C63] rounded-lg px-4 py-3 focus-within:border-[#2980EC] focus-within:shadow-[0_0_10px_rgba(41,128,236,0.2)] transition-all">
                                        <svg className="w-5 h-5 opacity-60 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
                                        </svg>
                                        <input 
                                            type="password"
                                            id="confirm-password"
                                            className="peer w-full bg-transparent border-b-2 border-[#2E3C63] mx-2 py-1 lg:py-2 placeholder-transparent focus:outline-none focus:border-[#2980EC] transition-colors outline-none text-white"
                                            name="confirm-password"
                                            placeholder="Confirma la contraseña"
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            {isLogin && (
                                <div className="flex justify-start animate-in fade-in duration-500">
                                    <a href="#" className="text-xs font-bold opacity-50 hover:opacity-100 transition-opacity tracking-widest uppercase text-white">
                                        ¿Olvidaste tu contraseña?
                                    </a>
                                </div>
                            )}

                            
                            
                            {
                                isLogin && (
                                    <div role="separator" className="flex items-center my-1 lg:my-2">
                                            <hr className="flex-grow border-[#2E3C63]" />
                                            <span className="px-4 opacity-50 text-sm font-medium text-white">O</span>
                                            <hr className="flex-grow border-[#2E3C63]" />
                                    </div>
                                    ) && (
                                    <div className="google flex">
                                        <button
                                            className='flex items-center justify-center gap-3 w-full bg-transparent border border-[#2E3C63] text-white hover:bg-[#2E3C63] py-3 lg:py-3.5 rounded-lg transition-colors text-sm lg:text-base font-bold cursor-pointer'
                                            type='button' 
                                            onClick={() => signIn('google',{ callbackUrl: '/dashboard' })}
                                        >
                                            <Image className="opacity-90" src={google_logo} alt='google-logo' width={20}/>
                                            CONTINUAR CON GOOGLE
                                        </button>
                                    </div>
                                )
                            }

                            <button 
                                type="submit"
                                className={`w-full bg-[#1E61B4] text-white font-bold py-3.5 lg:py-4 rounded-lg transition-transform text-sm lg:text-base flex items-center justify-center gap-2 ${
                                    isAnyLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#1E61B4]/90 active:scale-95 cursor-pointer'
                                }`}
                                disabled={isAnyLoading}
                            >
                                {isFormLoading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        {isLogin ? 'INICIANDO...' : 'CREANDO...'}
                                    </>
                                ) : (
                                    isLogin ? 'INICIAR SESIÓN' : 'REGISTRARSE'
                                )}
                            </button>

                        </form>

                        <footer className="mt-8 lg:mt-10 text-center pb-6 lg:pb-0">
                            <p className="text-sm text-white/80">
                                {isLogin ? '¿No tienes una cuenta?' : '¿Ya tienes una cuenta?'} 
                                <button 
                                    type="button"
                                    onClick={toggleSection}
                                    className="text-[#2980EC] font-semibold hover:text-white transition-colors opacity-100 ml-2 cursor-pointer"
                                >
                                    {isLogin ? 'Regístrate' : 'Inicia Sesión'}
                                </button>
                            </p>
                        </footer>
                    </div>
                </div>
            </section>
        </main>
    );
}