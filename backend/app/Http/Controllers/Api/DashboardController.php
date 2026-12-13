<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function __invoke()
    {
        $latestOrders = Order::with(['user', 'orderItems.product'])
            ->latest()
            ->take(5)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'total_users' => User::count(),
                'total_categories' => Category::count(),
                'total_products' => Product::count(),
                'total_orders' => Order::count(),
                'total_revenue' => (float) OrderItem::sum(DB::raw('price * quantity')),
                'latest_orders' => $latestOrders,
            ],
        ]);
    }
}
