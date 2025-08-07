<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Search extends Model
{   public function toSearchableArray()
    {
        return [
            'name' => $this->name,
            'description' => $this->description,
            'category' => $this->category,
        ];
    }
}
