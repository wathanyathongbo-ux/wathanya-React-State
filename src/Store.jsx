import React, { useState } from "react";

const Store = () => {
  const products = [
    { id: 1, name: "Wireless Mouse", price: 100 },
    { id: 2, name: "SD Card 128GB", price: 800 },
    { id: 3, name: "Earpod", price: 300 },
    { id: 4, name: "USB-C Cable 1M", price: 150 },
    { id: 5, name: "Universal Charger", price: 600 },
  ];

  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);

  const total = product ? product.price * qty : 0;
  const discount = total > 1000 ? total * 0.1 : 0;
  const net = total - discount;

 return (
  <div className="min-h-screen bg-gray-100 py-10">
    <div className="max-w-7xl mx-auto px-6">
      
     <h1 className="text-6xl font-bold text-cyan-300 bg-yellow-100 p-6 mb-12">
  ร้านธงฟ้า
</h1>
    <div className="flex gap-10 items-start">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 flex-1">
          {products.map((p) => (
            <div
              key={p.id}
              onClick={() => {
                setProduct(p);
                setQty(1);
              }}
              className="cursor-pointer bg-purple-100 rounded-2xl shadow p-6 border border-gray-100 hover:shadow-xl hover:-translate-y-1"
>
              <h3 className="font-semibold text-lg mb-2">
                {p.name}
              </h3>
              <p className="text-gray-600">{p.price} บาท</p>
            </div>
          ))}
        </div>
        <div className="w-96 bg-rose-100 rounded-2xl shadow-xl p-6 border border-gray-100">
          <h2 className="text-xl font-semibold mb-2">
            สรุปรายการ
          </h2>
          <hr className="my-4" />

          <div className="mb-3">
            <label className="block text-sm text-gray-500 mb-1">
              ชื่อสินค้า
            </label>
            <input
              readOnly
              value={product?.name || ""}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-500 mb-1">
              ราคา
            </label>
            <input
              readOnly
              value={product?.price || ""}
              className="w-full border rounded-lg px-3 py-2 bg-gray-50"
            />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm text-gray-500">จำนวน</span>
            <button
              onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
              className="w-8 h-8 rounded-full border hover:bg-gray-100"
            >
              -
            </button>
            <span className="w-10 text-center font-medium">
              {qty}
            </span>
            <button
              onClick={() => setQty(qty + 1)}
              className="w-8 h-8 rounded-full border hover:bg-gray-100"
            >
              +
            </button>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span>รวม</span>
              <span>{total} บาท</span>
            </div>
            <div className="flex justify-between text-red-500">
              <span>ส่วนลด</span>
              <span>{discount.toFixed(0)} บาท</span>
            </div>
            <div className="flex justify-between font-bold text-lg">
              <span>สุทธิ</span>
              <span>{net.toFixed(0)} บาท</span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            * ลด 10% เมื่อซื้อเกิน 1000 บาท
          </p>
        </div>
      </div>
    </div>
  </div>
);
};

export default Store;
