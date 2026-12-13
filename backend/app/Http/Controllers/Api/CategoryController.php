<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class CategoryController extends Controller
{
    // Get all categories
    public function index()
    {   
        $categories = Category::with('products')->latest()->get();
        $categories->each(function (Category $category) {
            $category->image_url = $category->image
                ? Storage::disk('public')->url($category->image)
                : null;
        });
        
        return response()->json([
            'success' => true,
            'data' => $categories
        ], 200);
    }

    // Create a new category
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name',
            'description' => 'nullable|string',
            'image' => ['nullable', 'image', 'max:2048'],

        ]);
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('categories', 'public');
        }

        $category = Category::create($validated);
        $category->image_url = $category->image
            ? Storage::disk('public')->url($category->image)
            : null;

        return response()->json([
            'success' => true,
            'message' => 'Category created successfully',
            'data' => $category
        ], 201);
    }

    // Get one category
    public function show(string $id)
    {
        $category = Category::with('products')->findOrFail($id);
        $category->image_url = $category->image
            ? Storage::disk('public')->url($category->image)
            : null;

        return response()->json([
            'success' => true,
            'data' => $category
        ], 200);
    }

    // Update a category
    public function update(Request $request, string $id)
    {
        $category = Category::findOrFail($id);

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,' . $category->id,
            'description' => 'nullable|string',
            'image' => ['nullable', 'image', 'max:2048'],
        ]);
        if ($request->hasFile('image')) {
            if ($category->image) {
                Storage::disk('public')->delete($category->image);
            }

            $validated['image'] = $request->file('image')->store('categories', 'public');
        }

        $category->update($validated);
        $category->image_url = $category->image
            ? Storage::disk('public')->url($category->image)
            : null;

        return response()->json([
            'success' => true,
            'message' => 'Category updated successfully',
            'data' => $category
        ], 200);
    }

    // Delete a category
    public function destroy(string $id)
    {
        $category = Category::findOrFail($id);
        if ($category->image) {
            Storage::disk('public')->delete($category->image);
        }
        $category->delete();

        return response()->json([
            'success' => true,
            'message' => 'Category deleted successfully'
        ], 200);
    }
}
