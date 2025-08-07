<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;


class Product extends Model
{
   
    protected $table = 'product';

    protected $fillable = [
        'name',
        'brand',
        'category',
        'price',
        'stock',
        'image',
    ];

    
}