<?php

namespace App\Http\Controllers;

use App\Models\AddCart;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class AddCartController extends Controller
{   

    
    // Get all products 
    public function index(): JsonResponse
    {
        $AddCart = AddCart::all();
        return response()->json([
            'success' => true,
            'data' => $AddCart
        ]);
    }

    // Store a new product
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'Brand' => 'required|string|max:255',
            'description' => 'nullable|string',
            'stock' => 'required|numeric',
            'price' => 'required|numeric',
            
        ]);

        $AddCart = AddCart::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'data' => $AddCart
        ], 201);
    }

    // Show a single product
    public function show($id): JsonResponse
    {
        $AddCart = AddCart::find($id);

        if (!$AddCart) {
            return response()->json([
                'success' => false,
                'message' => 'AddCart not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $AddCart
        ]);
    }

    // Update a product
    public function update(Request $request, $id): JsonResponse
    {
        $AddCart = AddCart::find($id);

        if (!$AddCart) {
            return response()->json([
                'success' => false,
                'message' => 'AddCart not found'
            ], 404);
        }

        $validated = $request->validate([
            'Brand' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric',
        ]);

        $AddCart->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => $AddCart
        ]);
    }

    // Delete a product
    public function destroy($id): JsonResponse
    {
        $AddCart = AddCart::find($id);

        if (!$AddCart) {
            return response()->json([
                'success' => false,
                'message' => 'AddCart not found'
            ], 404);
        }

        $AddCart->delete();

        return response()->json([
            'success' => true,
            'message' => 'AddCart deleted successfully'
        ]);
    }
}
