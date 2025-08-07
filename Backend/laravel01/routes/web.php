<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\UserController;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/',[UserController::class,'index']);
Route::get('/register', function () {
    return view('register'); 
   
});

Route::get('/products',[App\Http\Controllers\ProductController::class,'index'])->name(name: "products.index");
