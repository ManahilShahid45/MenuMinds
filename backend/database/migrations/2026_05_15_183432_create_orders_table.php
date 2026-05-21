<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('orders', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('dish');
            $table->float('amount');
            $table->string('status')->default('Completed');
            $table->timestamp('timestamp')->useCurrent();
            $table->uuid('restaurant_id');
            $table->uuid('menu_item_id')->nullable();
            $table->uuid('staff_id')->nullable();
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('orders');
    }
};