<?php

namespace App\Http\Controllers;

use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str; 


class AdminAuthController extends Controller
{
   public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string'
        ]);

        // Find by either username or company_name
        $admin = Admin::where('username', $request->username)
                    ->orWhere('company_name', $request->username)
                    ->first();

        if (!$admin || !Hash::check($request->password, $admin->password)) {
            return response()->json([
                'message' => 'Invalid credentials'
            ], 401);
        }

        // Create Sanctum token
        $token = $admin->createToken('admin-token', ['admin'])->plainTextToken;

        return response()->json([
            'token' => $token,
            'admin' => [
                'id' => $admin->id,
                'username' => $admin->username,
                'company_name' => $admin->company_name,
                'isAdmin' => true 
            ]
        ]);
    }

public function register(Request $request)
{
    $validated = $request->validate([
            'company_name' => 'required|string|max:255',
            'address' => 'required|string|max:255',
            'number' => 'required|string|max:15|unique:admins,phone',
            'password' => 'required|string|min:6|confirmed',
        ]);

    $admin = Admin::create([
            'company_name' => $validated['company_name'],
            'address' => $validated['address'],
            'username' => $validated['company_name'], // Or generate one
            'phone' => $validated['number'],
            'password' => Hash::make($validated['password']),
            'api_token' => Str::random(60),
        ]);

return response()->json([
            'message' => 'Admin registered successfully',
            'token' => $admin->api_token,
        ]);
    }
};