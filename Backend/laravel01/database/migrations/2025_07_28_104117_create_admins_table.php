<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('admins', function (Blueprint $table) {
    $table->id();
    $table->string('company_name')->nullable();  
    $table->string('address')->nullable();       
    $table->string('name')->nullable();          
    $table->string('username')->unique();
    $table->string('email')->unique()->nullable();
    $table->string('phone')->nullable();
    $table->string('password');
    $table->string('api_token', 80)->unique()->nullable();
    $table->boolean('is_active')->default(true);
    $table->rememberToken();
    $table->timestamps();
});
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('admins');
    }
};
