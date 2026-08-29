<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use Inertia\Inertia; // Tambahkan baris ini
use Inertia\Response;
use App\Models\Categories;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $categories = Categories::latest()->get();

        return Inertia::render('Kasir/Category/index', [
            'categories' => $categories,
        ]);
    }
}