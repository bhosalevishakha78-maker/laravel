<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class SearchController extends Controller
{
    public function suggestions(Request $request)
    {
        try {
            $request->validate([
                'q' => 'required|string|min:2'
            ]);

            $results = Product::where('name', 'like', '%'.$request->q.'%')
                ->take(5)
                ->get(['id', 'name', 'price', 'image']);

            return response()->json([
                'success' => true,
                'data' => $results->map(function ($product) {
                    return [
                        'id' => $product->id,
                        'name' => $product->name,
                        'price' => $product->price,
                        'image' => asset($product->image),
                        'url' => route('products.show', $product->id)
                    ];
                })
            ]);

        } catch (\Exception $e) {
            Log::error('Search suggestions error: '.$e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Server error'
            ], 500);
        }
    }

    public function search(Request $request)
    {
        try {
            $validated = $request->validate([
                'q' => 'required|string|min:2',
                'page' => 'sometimes|integer|min:1',
                'per_page' => 'sometimes|integer|min:1|max:50'
            ]);

            $perPage = $validated['per_page'] ?? 10;
            $page = $validated['page'] ?? 1;

            $results = Product::where('name', 'like', '%'.$validated['q'].'%')
                ->orWhere('description', 'like', '%'.$validated['q'].'%')
                ->paginate($perPage, ['*'], 'page', $page);

            return response()->json([
                'success' => true,
                'data' => $results->items(),
                'meta' => [
                    'total' => $results->total(),
                    'per_page' => $results->perPage(),
                    'current_page' => $results->currentPage()
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Search error: '.$e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Invalid search request'
            ], 400);
        }
    }
}