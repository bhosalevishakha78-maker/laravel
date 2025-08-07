<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Models\Category;


class CategoryController extends Controller
{
    // Get all products
    public function index(): JsonResponse
    {
        $category = Category::all();
        return response()->json([
            'success' => true,
            'data' => $category
        ]);
    }

    // Store a new product
    public function store(Request $request): JsonResponse
{
    $validated = $request->validate([
        'category_name' => 'required|string|max:255',
        'Number_product' => 'required|integer',
        'description' => 'nullable|string',
        'image' => 'nullable|string',
        'featured' => 'boolean'
    ]);

    $category = Category::create($validated);

    return response()->json([
        'success' => true,
        'message' => 'Category created successfully',
        'data' => $category
    ], 201);
}

    // Show a single product
    public function show($id): JsonResponse
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'Category not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $category
        ]);
    }

    // Update a product
    public function update(Request $request, $id): JsonResponse
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'category not found'
            ], 404);
        }

        $validated = $request->validate([
            'category_name' => 'sometimes|required|string|max:255',
            'Number_product' => 'sometimes|required|integer',
            'description' => 'nullable|string',
            'image' => 'nullable|string',          
            'featured' => 'boolean'
        ]);

        $category->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'category updated successfully',
            'data' => $category
        ]);
    }

    // Delete a product
    public function destroy($id): JsonResponse
    {
        $category = Category::find($id);

        if (!$category) {
            return response()->json([
                'success' => false,
                'message' => 'category not found'
            ], 404);
        }

        $category->delete();

        return response()->json([
            'success' => true,
            'message' => 'category deleted successfully'
        ]);
    }
}
