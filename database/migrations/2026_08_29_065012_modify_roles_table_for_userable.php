<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Ganti Schema::table menjadi Schema::create
        Schema::create('roles', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->nullableMorphs('userable'); // Membuat kolom userable_type & userable_id (nullable)
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('roles');
    }
};