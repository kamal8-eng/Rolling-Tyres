import { useState } from "react";
// import { collection, addDoc } from "firebase/firestore";
// import { db } from "../firebase";

// Import images
import p1 from "../assets/p1.jpg";
import p2 from "../assets/p2.jpg";
import p3 from "../assets/p3.jpg";
import p4 from "../assets/p4.jpg";
import p5 from "../assets/p5.jpg";
import p6 from "../assets/p6.jpg";
import p7 from "../assets/p7.jpg";
import p8 from "../assets/p8.jpg";
import p9 from "../assets/p9.webp";
import p10 from "../assets/p10.webp";
import p11 from "../assets/p11.webp";
import p12 from "../assets/p12.webp";
import p13 from "../assets/p13.webp";
import p14 from "../assets/p14.webp";
import p15 from "../assets/p15.webp";
import p16 from "../assets/p16.webp";
import p17 from "../assets/p17.jpg";
import p18 from "../assets/p18.jpg";
import p19 from "../assets/p19.jpg";
import p20 from "../assets/p20.jpg";
// import p20 from "../assets/p20.jpg";
import p21 from "../assets/p21.jpg";
import p22 from "../assets/p22.jpg";
// import p23 from "../assets/p23.jpg";
import p24 from "../assets/p24.jpg";
import p25 from "../assets/p25.jpg";
import p26 from "../assets/p26.jpg";
import p27 from "../assets/p27.jpg";
import p28 from "../assets/p28.jpg";
import p29 from "../assets/p29.jpg";
import p30 from "../assets/p30.jpg";
import p31 from "../assets/p31.jpg";
import p32 from "../assets/p32.jpg";
import p33 from "../assets/p33.jpg";
import p34 from "../assets/p34.jpg";
import p35 from "../assets/p35.jpg";
import p36 from "../assets/p36.jpg";
import p37 from "../assets/p37.jpg";
import p38 from "../assets/p38.jpg";
import p39 from "../assets/p39.jpg";
import p40 from "../assets/p40.jpg";
import p41 from "../assets/p41.jpg";
import p42 from "../assets/p42.jpg";
import p43 from "../assets/p43.jpg";
import p44 from "../assets/p44.jpg";
import p45 from "../assets/p45.jpg";
import p46 from "../assets/p46.jpg";
import p47 from "../assets/p47.jpg";
import p48 from "../assets/p48.jpg";
import p49 from "../assets/p49.jpg";
import p50 from "../assets/p50.jpg";
import p51 from "../assets/p51.jpg";
import p52 from "../assets/p52.jpg";
import p53 from "../assets/p53.jpg";
import p54 from "../assets/p54.jpg";
import p55 from "../assets/p55.jpg";
import p56 from "../assets/p56.jpg";
import p57 from "../assets/p57.jpg";
import p58 from "../assets/p58.jpg";
import p59 from "../assets/p59.jpg";
import p60 from "../assets/p60.jpg";
import p61 from "../assets/p61.jpg";
import p62 from "../assets/p62.jpg";
import p63 from "../assets/p63.jpg";
import p64 from "../assets/p64.jpg";
import p65 from "../assets/p65.jpg";
import p66 from "../assets/p66.jpg";
import p67 from "../assets/p67.jpg";
import p68 from "../assets/p68.jpg";
import p69 from "../assets/p69.jpg";
import p70 from "../assets/p70.jpg";
import p71 from "../assets/p71.jpg";
import p72 from "../assets/p72.jpg";
import p73 from "../assets/p73.jpg";
// import p74 from "../assets/p74.jpg";
// import p75 from "../assets/p75.jpg";
// import p76 from "../assets/p76.jpg";
// import p77 from "../assets/p77.jpg";
// import p78 from "../assets/p78.jpg";
// import p79 from "../assets/p79.jpg";
// import p80 from "../assets/p80.jpg";
// import p81 from "../assets/p81.jpg";
// import p82 from "../assets/p82.jpg";
// import p83 from "../assets/p83.jpg";
// import p84 from "../assets/p84.jpg";
// import p85 from "../assets/p85.jpg";
// import p86 from "../assets/p86.jpg";
// import p87 from "../assets/p87.jpg";
// import p88 from "../assets/p88.jpg";
// import p89 from "../assets/p89.jpg";
// import p90 from "../assets/p90.jpg";
// import p91 from "../assets/p91.jpg";
// import p92 from "../assets/p92.jpg";
// import p93 from "../assets/p93.jpg";
// import p94 from "../assets/p94.jpg";
// import p95 from "../assets/p95.jpg";
// import p96 from "../assets/p96.jpg";
// import p97 from "../assets/p97.jpg";
// import p98 from "../assets/p98.jpg";
// import p99 from "../assets/p99.jpg";
// import p100 from "../assets/p100.jpg";
// import p101 from "../assets/p101.jpg";
// import p102 from "../assets/p102.jpg";
// import p103 from "../assets/p103.jpg";
// import p104 from "../assets/p104.jpg";
// import p105 from "../assets/p105.jpg";
// import p106 from "../assets/p106.jpg";
// import p107 from "../assets/p107.jpg";
// import p108 from "../assets/p108.jpg";
// import p109 from "../assets/p109.jpg";
// import p110 from "../assets/p110.jpg";
// import p111 from "../assets/p111.jpg";
// import p112 from "../assets/p112.jpg";
// import p113 from "../assets/p113.jpg";
// import p114 from "../assets/p114.jpg";
// import p115 from "../assets/p115.jpg";
// import p116 from "../assets/p116.jpg";
// import p117 from "../assets/p117.jpg";
// import p118 from "../assets/p118.jpg";
// import p119 from "../assets/p119.jpg";
// import p120 from "../assets/p120.jpg";


// ShoppingPage component
export default function ShoppingPage({ addToCart }) {
  const [products] = useState([
    { id: 1, title: "195R15c", price: 49.99, image: p1 },
    { id: 2, title: "205/70R15c", price: 39.99, image: p2 },
    { id: 3, title: "195R15c", price: 29.99, image: p3 },
    { id: 4, title: "205/70R15c", price: 59.99, image: p4 },
    { id: 5, title: "225/70R15c", price: 89.99, image: p5 },
    { id: 6, title: "225/70R15c Check", price: 69.99, image: p6 },
    { id: 7, title: "205R16C", price: 34.99, image: p7 },
    { id: 8, title: "205R16C", price: 19.99, image: p8 },
    { id: 9, title: "205R16C", price: 24.99, image: p9 },
    { id: 10, title: "205R16C", price: 14.99, image: p10 },
    { id: 11, title: "195/65R15", price: 21.99, image: p11 },
    { id: 12, title: "Car Wash Kit", price: 29.99, image: p12 },
    { id: 13, title: "Windshield Wipers", price: 17.99, image: p13 },
    { id: 14, title: "Headlight Bulb", price: 12.99, image: p14 },
    { id: 15, title: "Car Jack", price: 39.99, image: p15 },
    { id: 16, title: "Tire Pressure Gauge", price: 9.99, image: p16 },
    { id: 17, title: "Battery Charger", price: 49.99, image: p17 },
    { id: 18, title: "Coolant", price: 22.99, image: p18 },
    { id: 19, title: "Brake Calipers", price: 79.99, image: p19 },
    { id: 20, title: "Oil Filter", price: 15.99, image: p20 },
        // { id: 20, title: "Oil Filter", price: 15.99, image: p20 },
    { id: 21, title: "Oil Filter", price: 15.99, image: p21 },
    { id: 22, title: "Oil Filter", price: 15.99, image: p22 },
    // { id: 23, title: "Oil Filter", price: 15.99, image: p23 },
    { id: 24, title: "Oil Filter", price: 15.99, image: p24 },
    { id: 25, title: "Oil Filter", price: 15.99, image: p25 },
    { id: 26, title: "Oil Filter", price: 15.99, image: p26 },
    { id: 27, title: "Oil Filter", price: 15.99, image: p27 },
    { id: 28, title: "Oil Filter", price: 15.99, image: p28 },
    { id: 29, title: "Oil Filter", price: 15.99, image: p29 },
    { id: 30, title: "Oil Filter", price: 15.99, image: p30 },
    { id: 31, title: "Oil Filter", price: 15.99, image: p31 },
    { id: 32, title: "Oil Filter", price: 15.99, image: p32 },
    { id: 33, title: "Oil Filter", price: 15.99, image: p33 },
    { id: 34, title: "Oil Filter", price: 15.99, image: p34 },
    { id: 35, title: "Oil Filter", price: 15.99, image: p35 },
    { id: 36, title: "Oil Filter", price: 15.99, image: p36 },
    { id: 37, title: "Oil Filter", price: 15.99, image: p37 },
    { id: 38, title: "Oil Filter", price: 15.99, image: p38 },
    { id: 39, title: "Oil Filter", price: 15.99, image: p39 },
    { id: 40, title: "Oil Filter", price: 15.99, image: p40 },
    { id: 41, title: "Oil Filter", price: 15.99, image: p41 },
    { id: 42, title: "Oil Filter", price: 15.99, image: p42 },
    { id: 43, title: "Oil Filter", price: 15.99, image: p43 },
    { id: 44, title: "Oil Filter", price: 15.99, image: p44 },
    { id: 45, title: "Oil Filter", price: 15.99, image: p45 },
    { id: 46, title: "Oil Filter", price: 15.99, image: p46 },
    { id: 47, title: "Oil Filter", price: 15.99, image: p47 },
    { id: 48, title: "Oil Filter", price: 15.99, image: p48 },
    { id: 49, title: "Oil Filter", price: 15.99, image: p49 },
    { id: 50, title: "Oil Filter", price: 15.99, image: p50 },
    { id: 51, title: "Oil Filter", price: 15.99, image: p51 },
    { id: 52, title: "Oil Filter", price: 15.99, image: p52 },
    { id: 53, title: "Oil Filter", price: 15.99, image: p53 },
    { id: 54, title: "Oil Filter", price: 15.99, image: p54 },
    { id: 55, title: "Oil Filter", price: 15.99, image: p55 },
    { id: 56, title: "Oil Filter", price: 15.99, image: p56 },
    { id: 57, title: "Oil Filter", price: 15.99, image: p57 },
    { id: 58, title: "Oil Filter", price: 15.99, image: p58 },
    { id: 59, title: "Oil Filter", price: 15.99, image: p59 },
    { id: 60, title: "Oil Filter", price: 15.99, image: p60 },
    { id: 61, title: "Oil Filter", price: 15.99, image: p61 },
    { id: 62, title: "Oil Filter", price: 15.99, image: p62 },
    { id: 63, title: "Oil Filter", price: 15.99, image: p63 },
    { id: 64, title: "Oil Filter", price: 15.99, image: p64 },
    { id: 65, title: "Oil Filter", price: 15.99, image: p65 },
    { id: 66, title: "Oil Filter", price: 15.99, image: p66 },
    { id: 67, title: "Oil Filter", price: 15.99, image: p67 },
    { id: 68, title: "Oil Filter", price: 15.99, image: p68 },
    { id: 69, title: "Oil Filter", price: 15.99, image: p68 },
    { id: 70, title: "Oil Filter", price: 15.99, image: p69 },
    { id: 71, title: "Oil Filter", price: 15.99, image: p70 },
    { id: 72, title: "Oil Filter", price: 15.99, image: p71 },
    { id: 73, title: "Oil Filter", price: 15.99, image: p72 },
    { id: 74, title: "Oil Filter", price: 15.99, image: p73 },

  ]);

   return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Shop</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
              <div className="w-full h-48 bg-gray-100 flex items-center justify-center overflow-hidden rounded-md border mb-4">
                <img src={item.image} alt={item.title} className="object-cover w-full h-full" />
              </div>

              <h3 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h3>
              <p className="text-gray-600 mb-4">High-quality {item.title}.</p>

              <div className="flex items-center justify-between mt-4">
                <span className="text-2xl font-bold text-gray-900">${item.price}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
