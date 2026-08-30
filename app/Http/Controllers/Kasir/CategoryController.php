<?php

namespace App\Http\Controllers\Kasir;

use App\Http\Controllers\Controller;
use App\Models\Categories;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(): Response
    {
        $categories = Categories::orderBy('name')->get();

        return Inertia::render('Kasir/categories/CategoryIndex', [
            'categories' => $categories,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Kasir/categories/CategoryCreate');
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:100|unique:categories,name',
            'description' => 'nullable|string|max:500',
            'is_active'   => 'boolean',
        ]);

        Categories::create($validated);

        return redirect()
            ->route('kasir.categories.index')
            ->with('success', 'Category created successfully.');
    }

    public function edit(Categories $category): Response
    {
        return Inertia::render('Kasir/categories/CategoryEdit', [
            'category' => $category,
        ]);
    }

    public function update(Request $request, Categories $category): RedirectResponse
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:100|unique:categories,name,' . $category->id,
            'description' => 'nullable|string|max:500',
            'is_active'   => 'boolean',
        ]);

        $category->update($validated);

        return redirect()
            ->route('kasir.categories.index')
            ->with('success', 'Category updated successfully.');
    }

    public function destroy(Categories $category): RedirectResponse
    {
        $category->delete();

        return redirect()
            ->route('kasir.categories.index')
            ->with('success', 'Category deleted successfully.');
    }
}
