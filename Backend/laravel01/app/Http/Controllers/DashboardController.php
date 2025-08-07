<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use App\Models\Dashboard;


class DashboardController extends Controller
{
    // Get all products
    public function index(): JsonResponse
    {
        $Dashboard = Dashboard::all();
        return response()->json([
            'success' => true,
            'data' => $Dashboard
        ]);
    }

    // Store a new product
    public function store(Request $request): JsonResponse
{
    $validated = $request->validate([

        'Total_product' => 'required|integer',
        'Total_category' => 'required|integer',
        'Total_order' => 'required|integer'
        
    ]);

    $Dashboard = Dashboard::create($validated);

    return response()->json([
        'success' => true,
        'message' => 'Order Saved successfully',
        'data' => $Dashboard
    ], 201);
}

    // Show a single product
    public function show($id): JsonResponse
    {
        $Dashboard = Dashboard::find($id);

        if (!$Dashboard) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $Dashboard
        ]);
    }

    

    // Delete a product
    public function destroy($id): JsonResponse
    {
        $Dashboard = Dashboard::find($id);

        if (!$Dashboard) {
            return response()->json([
                'success' => false,
                'message' => 'Order not found'
            ], 404);
        }

        $Dashboard->delete();

        return response()->json([
            'success' => true,
            'message' => 'Order deleted successfully'
        ]);
    }
}

