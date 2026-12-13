<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::with('category')->latest()->get();
        $products->each(function (Product $product) {
            $product->image_url = $product->image
                ? Storage::disk('public')->url($product->image)
                : null;
        });

        return response()->json([
            'success' => true,
            'data' => $products,
        ], 200);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('products', 'public');
        }

        $product = Product::create($validated);
        $product->image_url = $product->image
            ? Storage::disk('public')->url($product->image)
            : null;

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'data' => $product->load('category'),
        ], 201);
    }

    public function show(string $id)
    {
        $product = Product::with('category')->findOrFail($id);
        $product->image_url = $product->image
            ? Storage::disk('public')->url($product->image)
            : null;

        return response()->json([
            'success' => true,
            'data' => $product,
        ], 200);
    }

    public function update(Request $request, string $id)
    {
        $product = Product::findOrFail($id);

        $validated = $request->validate([
            'category_id' => 'required|exists:categories,id',
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => ['nullable', 'image', 'max:2048'],
        ]);

        $oldImage = $product->image;
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('products', 'public');
        }

        $product->update($validated);
        if ($request->hasFile('image') && $oldImage) {
            Storage::disk('public')->delete($oldImage);
        }
        $product->image_url = $product->image
            ? Storage::disk('public')->url($product->image)
            : null;

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => $product->load('category'),
        ], 200);
    }

    public function destroy(string $id)
    {
        $product = Product::findOrFail($id);
        $image = $product->image;
        $product->delete();
        if ($image) {
            Storage::disk('public')->delete($image);
        }

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully',
        ], 200);
    }
}
