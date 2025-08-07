<?php

use Illuminate\Http\Request;

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\SearchController;
use App\Http\Controllers\AddCartController;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\OTPController;
use App\Http\Controllers\MailLoginController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/send-email-otp', [AuthController::class, 'sendEmailOtp']);
Route::post('/verify-email-otp', [AuthController::class, 'verifyEmailOtp']);


Route::post('/mail/send-otp', [MailLoginController::class, 'sendOtp']);
Route::post('/mail/verify-otp', [MailLoginController::class, 'verifyOtp']);

Route::post('/otp/send', [OTPController::class, 'send']);
Route::post('/otp/verify', [OTPController::class, 'verify']);

Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);
Route::post('/send-email-otp', [AuthController::class, 'sendEmailOTP']);
Route::post('/verify-email-otp', [AuthController::class, 'verifyEmailOTP']);
Route::post('/send-phone-otp', [AuthController::class, 'sendPhoneOTP']);
Route::post('/verify-phone-otp', [AuthController::class, 'verifyPhoneOTP']);
Route::get('/auth/google', [AuthController::class, 'redirectToGoogle']);
Route::get('/api/auth/google/callback', [AuthController::class, 'handleGoogleCallback']);
Route::post('/auth/google', [AuthController::class, 'handleGoogleAuth']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('me', [AuthController::class, 'me']);
    Route::post('logout', [AuthController::class, 'logout']);
});
Route::middleware('auth:sanctum')->post('/logout', function (Request $request) {
    $request->user()->currentAccessToken()->delete();
    return response()->json(['message' => 'Logged out']);
});


         Route::middleware(['auth:sanctum'])->group(function () {
                Route::get('/admin/products', [ProductController::class, 'index']); // List all products
                Route::post('/admin/products', [ProductController::class, 'store']);
                Route::get('/admin/products/{id}', [ProductController::class, 'show']); // Read single
                Route::put('/admin/products/{id}', [ProductController::class, 'update']); 
                Route::delete('/admin/products/{id}', [ProductController::class, 'destroy']); 
 });
        Route::middleware(['auth:sanctum'])->group(function () {
                Route::get('admin/orders', [OrderController::class, 'index']); // List all products
                Route::post('admin/orders', [OrderController::class, 'store']);
                Route::get('admin/orders/{id}', [OrderController::class, 'show']); // Read single
                Route::delete('admin/orders/{id}', [OrderController::class, 'destroy']); 
 });
Route::middleware(['auth:sanctum'])->group(function () {
                Route::get('admin/category', [CategoryController::class, 'index']); // List all products
                Route::post('admin/category', [CategoryController::class, 'store']);
                Route::get('admin/category/{id}', [CategoryController::class, 'show']); // Read single
                Route::delete('admin/category/{id}', [CategoryController::class, 'destroy']); 
 });

 Route::middleware(['auth:sanctum'])->group(function () {
                Route::get('/dashboard', [DashboardController::class, 'index']); // List all products
                Route::post('/dashboard', [DashboardController::class, 'store']);
                Route::get('/dashboard/{id}', [DashboardController::class, 'show']); // Read single
                Route::delete('/dashboard/{id}', [DashboardController::class, 'destroy']); 
 });


 Route::get('/search', [SearchController::class, 'search']);
 Route::get('/search/suggestions', [SearchController::class, 'suggestions']);

Route::middleware(['auth:sanctum'])->group(function () {
                Route::get('/AddCart', [AddCartController::class, 'index']); // List all products
                Route::post('/AddCart', [AddCartController::class, 'store']);
                Route::get('/AddCart/{id}', [AddCartController::class, 'show']); // Read single
                Route::put('/AddCart/{id}', [AddCartController::class, 'update']); 
                Route::delete('/AddCart/{id}', [AddCartController::class, 'destroy']); 
 });

//admin
 Route::post('/admin/login', [AdminAuthController::class, 'login']);
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/admin/dashboard', [AdminController::class, 'dashboard']);
});
Route::post('/admin/register', [AdminAuthController::class, 'register']);

