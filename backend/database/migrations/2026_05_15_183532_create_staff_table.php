<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('staff', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->string('name');
            $table->string('role')->default('Staff');
            $table->float('performance')->default(100);
            $table->uuid('restaurant_id');
            $table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('staff');
    }
};