"use client";

import Link from "next/link";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

export default function Hero() {
  return (
    <section className="relative w-full h-[85vh]">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        className="w-full h-full"
      >
        {/* Slide 1 */}
        <SwiperSlide>
          <div className="relative w-full h-[85vh]">
            <Image
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1920&q=80"
              alt="Banner 1"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
                Lançamentos Exclusivos
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-200 drop-shadow-md">
                Confira as novidades que acabaram de chegar
              </p>
              <Link
                href="/products"
                className="mt-6 px-8 py-3 bg-yellow-400 text-gray-900 font-semibold rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition"
              >
                Comprar Agora
              </Link>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 2 */}
        <SwiperSlide>
          <div className="relative w-full h-[85vh]">
            <Image
              src="https://images.unsplash.com/photo-1581090700227-4c4f50b1d09c?auto=format&fit=crop&w=1920&q=80"
              alt="Banner 2"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
                Promoções Imperdíveis
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-200 drop-shadow-md">
                Descontos especiais em produtos selecionados
              </p>
              <Link
                href="/products"
                className="mt-6 px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition"
              >
                Ver Promoções
              </Link>
            </div>
          </div>
        </SwiperSlide>

        {/* Slide 3 */}
        <SwiperSlide>
          <div className="relative w-full h-[85vh]">
            <Image
              src="https://images.unsplash.com/photo-1512499617640-c2f999098c01?auto=format&fit=crop&w=1920&q=80"
              alt="Banner 3"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white px-6">
              <h1 className="text-4xl md:text-6xl font-extrabold drop-shadow-lg">
                Frete Grátis
              </h1>
              <p className="mt-4 text-lg md:text-xl text-gray-200 drop-shadow-md">
                Aproveite frete grátis em compras acima de R$199
              </p>
              <Link
                href="/products"
                className="mt-6 px-8 py-3 bg-green-500 text-white font-semibold rounded-lg shadow-md hover:scale-105 hover:shadow-lg transition"
              >
                Aproveitar
              </Link>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>
  );
}
