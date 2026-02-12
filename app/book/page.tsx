'use client';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { supabase } from '../lib/supabase';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const carId = searchParams.get('id'); // Узнаем, какую машину выбрали
  const router = useRouter();

  const [car, setCar] = useState<any>(null);
  const [user, setUser] = useState<any>(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // 1. Проверяем, вошел ли пользователь
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        alert('Пожалуйста, сначала войдите или зарегистрируйтесь!');
        router.push('/login');
      } else {
        setUser(user);
      }
    };

    // 2. Загружаем данные о машине из базы
    const fetchCar = async () => {
      if (!carId) return;
      const { data } = await supabase
        .from('cars')
        .select('*')
        .eq('id', carId)
        .single();
      setCar(data);
    };

    checkUser();
    fetchCar();
  }, [carId]);

  const handleBooking = async () => {
    if (!startDate || !endDate) return alert('Пожалуйста, выберите даты!');

    setLoading(true);

    // Считаем дни и цену
    const start = new Date(startDate);
    const end = new Date(endDate);
    const daysDiff = Math.ceil(
      (end.getTime() - start.getTime()) / (1000 * 3600 * 24)
    );
    const days = daysDiff > 0 ? daysDiff : 1; // Минимум 1 день
    const totalPrice = days * car.price_per_day_azn;

    // Отправляем в Telegram через нашего "почтальона"
    const res = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        carModel: `${car.brand} ${car.model}`,
        name: user.email,
        phone: user.phone || 'Не указан', // Если в профиле нет телефона
        dates: `${startDate} — ${endDate} (${days} дн.)`,
        price: totalPrice,
      }),
    });

    const result = await res.json();
    setLoading(false);

    if (result.success) {
      alert('✅ Заявка отправлена! Мы свяжемся с вами.');
      router.push('/'); // Возврат на главную
    } else {
      alert('Ошибка отправки: ' + JSON.stringify(result.error));
    }
  };

  if (!car || !user)
    return <div className="p-10 text-center">Загрузка данных...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-4 flex justify-center items-center font-sans">
      <div className="bg-white p-6 rounded-xl shadow-lg max-w-lg w-full">
        <h1 className="text-2xl font-bold mb-4">Бронирование</h1>

        {/* Карточка выбранного авто */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-100 rounded-lg flex gap-4">
          {car.image_url && (
            <img
              src={car.image_url}
              className="w-24 h-24 object-cover rounded"
            />
          )}
          <div>
            <h2 className="text-lg font-bold text-blue-900">
              {car.brand} {car.model}
            </h2>
            <p className="text-gray-600 text-sm">{car.year} год</p>
            <p className="text-xl font-bold mt-1 text-blue-600">
              {car.price_per_day_azn} ₼{' '}
              <span className="text-xs text-gray-400">/ день</span>
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-bold mb-1 text-gray-700">
              Дата получения
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg bg-gray-50"
              onChange={(e) => setStartDate(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold mb-1 text-gray-700">
              Дата возврата
            </label>
            <input
              type="date"
              className="w-full p-3 border rounded-lg bg-gray-50"
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>

          <div className="pt-4">
            <button
              onClick={handleBooking}
              disabled={loading}
              className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition shadow-lg"
            >
              {loading ? 'Отправка...' : 'Подтвердить бронь'}
            </button>
            <p className="text-xs text-center text-gray-400 mt-3">
              🔒 Оплата производится наличными в офисе при получении автомобиля.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
