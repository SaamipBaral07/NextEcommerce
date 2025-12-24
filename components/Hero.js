"use client";
import Image from "next/image";
import { Flame, Check } from "lucide-react";

export default function Hero() {
  return (
    <section className="container mx-auto py-16">
      <div className="grid md:grid-cols-2 gap-0 items-stretch">
        
        {/* LEFT CONTENT */}
        <div className="bg-cyan-50 rounded-2xl p-10 flex flex-col justify-between">
          {/* Badge */}
          <span className="inline-flex items-center gap-1 bg-white text-xs px-2 py-1 rounded-full shadow w-fit">
            <Flame size={12} className="text-orange-500" />
            Hot Deals
          </span>

          {/* Title */}
          <h1 className="text-4xl font-bold mt-6 leading-tight">
            Enjoy 10% off in all <br /> our products.
          </h1>

          {/* Description */}
          <p className="text-gray-600 mt-4 max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Tags */}
          <div className="flex gap-3 mt-6">
            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm shadow">
              <Check size={14} /> Lorem
            </span>
            <span className="flex items-center gap-2 bg-white px-4 py-2 rounded-full text-sm shadow">
              <Check size={14} /> Ipsum
            </span>
          </div>

        
          <div className="flex items-center justify-between mt-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300" />
              <div className="text-sm">
                <p className="font-medium">John Smith</p>
                <p className="text-gray-500">15 March 2022</p>
              </div>
            </div>

            <button className="bg-black text-white px-6 py-3 rounded-full flex items-center gap-2">
              View Products
              <span className="bg-white text-black rounded-full w-6 h-6 flex items-center justify-center">
                →
              </span>
            </button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="rounded-2xl overflow-hidden h-full">
          <Image
            src="/hero.png"   
            alt="Products"
            width={600}
            height={600}
            className="w-full h-full object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
}
