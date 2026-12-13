<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    public function index()
    {
        $items = OrderItem::with(['order.user', 'product'])->latest()->get();

        return response()->json([
            'success' => true,
            'data' => $items,
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'order_id' => 'required|exists:orders,id',
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
        ]);

        $product = Product::findOrFail($validated['product_id']);

        $item = OrderItem::create([
            'order_id' => $validated['order_id'],
            'product_id' => $product->id,
            'quantity' => $validated['quantity'],
            'price' => $product->price,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Order item created successfully',
            'data' => $item->load(['order.user', 'product']),
        ], 201);
    }

    public function show(string $id)
    {
        $item = OrderItem::with(['order.user', 'product'])->findOrFail($id);

        return response()->json([
            'success' => true,
            'data' => $item,
        ], 200);
    }

    public function update(Request $request, string $id)
    {
        $item = OrderItem::findOrFail($id);

        $validated = $request->validate([
            'quantity' => 'required|integer|min:1',
        ]);

        $item->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Order item updated successfully',
            'data' => $item->load(['order.user', 'product']),
        ], 200);
    }

    public function destroy(string $id)
    {
        $item = OrderItem::findOrFail($id);
        $item->delete();

        return response()->json([
            'success' => true,
            'message' => 'Order item deleted successfully',
        ], 200);
    }
}