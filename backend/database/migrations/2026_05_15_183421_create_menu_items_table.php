<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('menu_items', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('dish');
            $table->string('category');
            $table->float('price');
            $table->string('status')->default('Active');
            $table->uuid('restaurant_id');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('menu_items');
    }
};