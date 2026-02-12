'use client';
import { useState } from 'react';
// Вот здесь мы исправили путь (две точки в начале):
import { supabase } from '../lib/supabase';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (type: 'LOGIN' | 'REGISTER') => {
    setLoading(true);
    let error;

    if (type === 'REGISTER') {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
      });
      error = signUpError;
      if (!error)
        alert(
          'Регистрация успешна! Проверьте почту или войдите (если отключили подтверждение).'
        );
    } else {
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      error = signInError;
      if (!error) {
        router.push('/'); // Перенаправить на главную после входа
      }
    }

    setLoading(false);
    if (error) alert(error.message);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4 font-sans">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Вход в систему</h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Пароль"
          className="w-full p-3 border rounded mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="flex gap-4">
          <button
            onClick={() => handleLogin('LOGIN')}
            disabled={loading}
            className="flex-1 bg-black text-white py-3 rounded hover:bg-gray-800"
          >
            Войти
          </button>
          <button
            onClick={() => handleLogin('REGISTER')}
            disabled={loading}
            className="flex-1 border border-black text-black py-3 rounded hover:bg-gray-50"
          >
            Регистрация
          </button>
        </div>
        <p className="mt-4 text-xs text-center text-gray-400">
          Для теста используй любой email и пароль (мин 6 символов)
        </p>
      </div>
    </div>
  );
}
