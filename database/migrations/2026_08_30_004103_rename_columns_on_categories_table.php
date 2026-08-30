<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->renameColumn('name',        'nama');
            $table->renameColumn('description', 'deskripsi');
            $table->renameColumn('is_active',   'is_aktif');
        });
    }

    public function down(): void
    {
        Schema::table('categories', function (Blueprint $table) {
            $table->renameColumn('nama',      'name');
            $table->renameColumn('deskripsi', 'description');
            $table->renameColumn('is_aktif',  'is_active');
        });
    }
};
