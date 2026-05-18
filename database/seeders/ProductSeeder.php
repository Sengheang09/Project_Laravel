<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            [
                'name' => 'Dell XPS 13',
                'category' => 'laptops',
                'price' => 1299,
                'original_price' => 1499,
                'image' => 'images/dell.png',
                'specs' => 'Intel i7 • 16GB RAM • 512GB SSD • 13.3" FHD',
                'description' => 'The Dell XPS 13 is designed to be the best. With a 4-sided InfinityEdge display, it delivers an immersive screen experience.',
                'featured' => true,
            ],
            [
                'name' => 'MacBook Air M2',
                'category' => 'laptops',
                'price' => 1099,
                'original_price' => 1199,
                'image' => 'images/macbookm2.png',
                'specs' => 'Apple M2 • 8GB RAM • 256GB SSD • 13.6" Retina',
                'description' => 'Supercharged by M2. The MacBook Air is strikingly thin and fast.',
                'featured' => true,
            ],
            [
                'name' => 'ASUS ZenBook 14',
                'category' => 'laptops',
                'price' => 999,
                'original_price' => null,
                'image' => 'images/asuszenbook.png',
                'specs' => 'AMD Ryzen 7 • 16GB RAM • 1TB SSD • 14" OLED',
                'description' => 'Zenbook 14 OLED is built for effortless portability.',
                'featured' => false,
            ],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}