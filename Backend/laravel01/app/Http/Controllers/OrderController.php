<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Models\Order;


class OrderController extends Controller
{
    // Get all products
    public function index(): JsonResponse
    {
        $orders = Order::all();
        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    // Store a new product
    public function store(Request $request)
{
    $validated = $request->validate([
        'Customer' => 'required|string|max:255',
        'date' => 'required|date',
        'amount' => 'nullable|numeric',
        'status' => 'required|numeric',
        'action' => 'nullable|string|max:255',
    ]);

    $order = Order::create($validated);

    return response()->json([
        'message' => 'Order created successfully',
        'data' => $order,
    ], 201);
}


    // Show a single product
    public function show($id): JsonResponse
    {
        $product = Order::find($id);

        if (!$Orders) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    
    // Delete a product
    public function destroy($id): JsonResponse
    {
        $orders = Order::find($id);

        if (!$orders) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        $orders->delete();

        return response()->json([
            'success' => true,
            'message' => 'Order deleted successfully'
        ]);
    }
}
