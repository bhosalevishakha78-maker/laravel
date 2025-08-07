<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{   

    
    // Get all products 
    public function index(): JsonResponse
    {
        $products = Product::all();
        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    // Store a new product
    public function store(Request $request): JsonResponse
{
    $validated = $request->validate([
        'name' => 'required|string',
    'brand' => 'required|string',
    'price' => 'required|numeric',
    'stock' => 'required|integer',
    'category' => 'required|string',
    'description' => 'nullable|string',
    'image' => 'nullable|image|max:2048',
]);

    $product = Product::create($validated);

    return response()->json([
        'success' => true,
        'message' => 'Product created successfully',
        'data' => $product
    ], 201);
}

    // Show a single product
    public function show($id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $product
        ]);
    }

    // Update a product
    public function update(Request $request, $id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        $validated = $request->validate([
    'name' => 'required|string',
    'brand' => 'required|string',
    'price' => 'required|numeric',
    'stock' => 'required|integer',
    'category' => 'required|string',
    'description' => 'nullable|string',
    'image' => 'nullable|image|max:2048',
]);
$product->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => $product
        ]);
    }

    // Delete a product
    public function destroy($id): JsonResponse
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found'
            ], 404);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully'
        ]);
    }
}
