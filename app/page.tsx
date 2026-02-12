'use client';

import { useEffect, useState } from 'react';
import { supabase } from './lib/supabase';

export default function Home() {
  const [cars, setCars] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      // Запрашиваем машины из базы
      const { data, error } = await supabase.from('cars').select('*');

      if (error) {
        console.error('Ошибка:', error);
      } else {
        setCars(data || []);
      }
      setLoading(false);
    };

    fetchCars();
  }, []);

  if (loading) return <div className="p-10 text-center">Загрузка машин...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <header className="flex justify-between items-center mb-8 border-b pb-4">
        <h1 className="text-3xl font-bold text-gray-800">Baku Car Rental 🇦🇿</h1>
        <div className="text-sm text-gray-500">Оплата при получении</div>
      </header>

      {/* Сетка с машинами */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div
            key={car.id}
            className="bg-white border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
          >
            {/* Фото машины */}
            {car.image_url ? (
              <img
                src={car.image_url}
                alt={car.model}
                className="w-full h-48 object-cover"
              />
            ) : (
              <div className="w-full h-48 bg-gray-200 flex items-center justify-center text-gray-500">
                Нет фото
              </div>
            )}

            <div className="p-5">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">
                    {car.brand} {car.model}
                  </h2>
                  <p className="text-gray-500 text-sm">{car.year} год</p>
                </div>
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                  Доступно
                </span>
              </div>

              <div className="mt-4 flex justify-between items-center">
                <div>
                  <span className="text-2xl font-bold text-blue-600">
                    {car.price_per_day_azn} ₼
                  </span>
                  <span className="text-gray-400 text-sm"> / день</span>
                </div>

                {/* Правильная кнопка, которая ведет на бронирование конкретной машины */}
                <a
                  href={`/book?id=${car.id}`}
                  className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition inline-block text-center"
                >
                  Бронировать
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
