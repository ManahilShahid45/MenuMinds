<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('inventory_items', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->float('stock')->default(0);
            $table->string('unit')->default('units');
            $table->float('min_stock')->default(10);
            $table->uuid('restaurant_id');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('inventory_items');
    }
};