<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $users = User::factory(10)->create();
        $categories = Category::factory(5)->create();

        $products = Product::factory(20)->create([
            'category_id' => fn () => $categories->random()->id,
        ]);

        foreach (range(1, 20) as $index) {
            $order = Order::factory()->create([
                'user_id' => $users->random()->id,
            ]);

            $itemCount = fake()->numberBetween(1, min(4, $products->count()));
            foreach (range(1, $itemCount) as $itemIndex) {
                $product = $products->random();

                OrderItem::factory()->create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => fake()->numberBetween(1, 5),
                    'price' => $product->price,
                ]);
            }
        }
    }
}
