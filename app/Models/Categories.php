<?php

namespace App\Models;

class Categories extends Category
{
    protected $table = 'categories';

    public function products()
    {
        return $this->hasMany(Product::class);
    }
}
