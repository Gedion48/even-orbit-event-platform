'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Event } from '@/types/event';
import { Plus, Minus } from 'lucide-react';

export function TicketCounter({ event }: { event: Event }) {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    if (quantity < event.maxTickets) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const totalPrice = event.price * quantity;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between bg-[#1A1F27] rounded-lg p-3">
        <button
          onClick={handleDecrement}
          disabled={quantity === 1}
          className="p-2 hover:bg-[#2A2F3A] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Decrease quantity"
        >
          <Minus size={18} className="text-[#3AAFFF]" />
        </button>

        <div className="text-center">
          <p className="text-white font-bold text-2xl">{quantity}</p>
          <p className="text-[#707070] text-xs">ticket{quantity !== 1 ? 's' : ''}</p>
        </div>

        <button
          onClick={handleIncrement}
          disabled={quantity === event.maxTickets}
          className="p-2 hover:bg-[#2A2F3A] rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition"
          aria-label="Increase quantity"
        >
          <Plus size={18} className="text-[#3AAFFF]" />
        </button>
      </div>

      <div className="space-y-2 pb-4 border-b border-[#2A2F3A]">
        <div className="flex justify-between text-[#A0A0A0]">
          <span>${event.price} x {quantity}</span>
          <span>${event.price * quantity}</span>
        </div>
        <div className="flex justify-between font-bold text-white text-lg">
          <span>Total</span>
          <span className="text-[#3AAFFF]">${totalPrice}</span>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-[#707070] text-xs">
          Available: {event.maxTickets - quantity + 1} left
        </p>
        <Button className="w-full bg-gradient-to-r from-[#3AAFFF] to-[#A25CFF] hover:opacity-90 text-black font-bold py-6">
          Get Tickets for ${totalPrice}
        </Button>
      </div>
    </div>
  );
}
