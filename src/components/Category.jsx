import React from 'react';
import CategoryCart from './CategoryCart';

function Category({ searchTerm = "" }) {


  const laptops = [
    {
      id: 1,
      name: "Dell Inspiron 15",
      image: "https://pchouse.com.pk/wp-content/uploads/2021/09/Dell-Inspiron-15-3501.jpg",
      description: "A powerful and reliable laptop with Intel i7 processor and 16GB RAM."
    },
    {
      id: 2,
      name: "HP Pavilion x360",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqKJ0DTtMJAK8HEcXTLUhq3uc-qhR6V1OhSyDo3-r3-H4E_E-b8lNgAxmVjLW_xNpI6KU&usqp=CAU",
      description: "Convertible touchscreen laptop perfect for students and professionals."
    },
    {
      id: 3,
      name: "Apple MacBook Air M2",
      image: "https://photos5.appleinsider.com/gallery/product_pages/351-hero.jpg",
      description: "Ultra-slim design with Apple M2 chip and all-day battery life."
    },
    {
      id: 4,
      name: "Lenovo IdeaPad 3",
      image: "https://progenix.co.za/image/cache/catalog/laptops/lenovo/ideapad-3/lenovo-ideapad-3-grey-3-800x800-0.jpg",
      description: "Affordable everyday laptop with AMD Ryzen 5 and fast SSD storage."
    },
    {
      id: 5,
      name: "ASUS ROG Strix G16",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0msZpc1EQsIiijHwKU-uBv0a9coNPVkMM_Q&s",
      description: "High-performance gaming laptop with RTX graphics and RGB keyboard."
    },
    {
      id: 6,
      name: "Acer Aspire 7",
      image: "https://laptopmedia.com/wp-content/uploads/2021/01/3-48-e1619534475814.jpg",
      description: "Sleek, powerful, and great value for everyday use and light gaming."
    },
    {
      id: 7,
      name: "ASUS ROG Strix G16",
      image: "https://pc7.ae/storage/products/1751629805-6867bfedac6d9.webp",
      description: "High-performance gaming laptop with RTX graphics and RGB keyboard."
    },
    {
      id: 8,
      name: "Acer Aspire 7",
      image: "https://www.bhphotovideo.com/images/fb/acer_nh_gxcaa_004_aspire_7_a715_72g_79r9_i7_8750h_1432508.jpg",
      description: "Sleek, powerful, and great value for everyday use and light gaming."
    }
  ];


  const q = (searchTerm || "").toLowerCase().trim();

  const filtered = laptops.filter((el) => {
    const name = (el.name || "").toLowerCase();
    const desc = (el.description || "").toLowerCase();
    return name.includes(q) || desc.includes(q);
  });


  return (
    <div className="container mx-auto pt-16">
    <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-8 relative inline-block">
    Categories
    {/* Accent underline */}
    <span className="absolute left-0 -bottom-2 w-16 h-1 bg-green-600 rounded-full"></span>
  </h2>
  <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.length ? (
          filtered.map((el) => (
            <CategoryCart
              key={el.id}
              image={el.image}
              name={el.name}
              description={el.description}
            />
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No results for "{searchTerm}"
          </p>
        )}
  </div>
</div>

  );
}

export default Category;
