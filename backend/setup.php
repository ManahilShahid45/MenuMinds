<?php

$modelsDir = __DIR__ . '/app/Models';
$migrationsDir = __DIR__ . '/database/migrations';

$models = [
    'Restaurant.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Restaurant extends Model {
    use HasUuids;
    protected $guarded = [];
    public function menuItems() { return $this->hasMany(MenuItem::class); }
    public function orders() { return $this->hasMany(Order::class); }
    public function recipes() { return $this->hasMany(Recipe::class); }
    public function inventory() { return $this->hasMany(InventoryItem::class); }
    public function staff() { return $this->hasMany(Staff::class); }
}
PHP,

    'MenuItem.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class MenuItem extends Model {
    use HasUuids;
    protected $guarded = [];
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function orders() { return $this->hasMany(Order::class); }
    public function recipe() { return $this->hasOne(Recipe::class); }
}
PHP,

    'Order.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Order extends Model {
    use HasUuids;
    protected $guarded = [];
    public function menuItem() { return $this->belongsTo(MenuItem::class); }
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function staff() { return $this->belongsTo(Staff::class); }
}
PHP,

    'Recipe.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Recipe extends Model {
    use HasUuids;
    protected $guarded = [];
    public function ingredients() { return $this->hasMany(Ingredient::class); }
    public function menuItem() { return $this->belongsTo(MenuItem::class); }
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
}
PHP,

    'Ingredient.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Ingredient extends Model {
    use HasUuids;
    protected $guarded = [];
    public function recipe() { return $this->belongsTo(Recipe::class); }
    public function inventoryItem() { return $this->belongsTo(InventoryItem::class); }
}
PHP,

    'InventoryItem.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class InventoryItem extends Model {
    use HasUuids;
    protected $guarded = [];
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function ingredients() { return $this->hasMany(Ingredient::class); }
}
PHP,

    'Staff.php' => <<<'PHP'
<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Staff extends Model {
    use HasUuids;
    protected $guarded = [];
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function orders() { return $this->hasMany(Order::class); }
}
PHP,
];

foreach ($models as $name => $content) {
    file_put_contents("$modelsDir/$name", $content);
}

// Map migrations
function updateMigration($keyword, $tableContent) {
    global $migrationsDir;
    $files = scandir($migrationsDir);
    foreach ($files as $file) {
        if (strpos($file, "create_{$keyword}_table") !== false) {
            $content = <<<PHP
<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void {
        Schema::create('{$keyword}', function (Blueprint \$table) {
            \$table->uuid('id')->primary();
{$tableContent}
            \$table->timestamps();
        });
    }
    public function down(): void {
        Schema::dropIfExists('{$keyword}');
    }
};
PHP;
            file_put_contents("$migrationsDir/$file", $content);
            return;
        }
    }
}

updateMigration('restaurants', <<<'PHP'
            $table->string('email')->unique();
            $table->string('password');
            $table->string('name');
PHP);

updateMigration('menu_items', <<<'PHP'
            $table->string('dish');
            $table->string('category');
            $table->float('price');
            $table->string('status')->default('Active');
            $table->uuid('restaurant_id');
PHP);

updateMigration('orders', <<<'PHP'
            $table->string('dish');
            $table->float('amount');
            $table->string('status')->default('Completed');
            $table->timestamp('timestamp')->useCurrent();
            $table->uuid('restaurant_id');
            $table->uuid('menu_item_id')->nullable();
            $table->uuid('staff_id')->nullable();
PHP);

updateMigration('recipes', <<<'PHP'
            $table->string('dish');
            $table->uuid('restaurant_id');
            $table->uuid('menu_item_id')->nullable()->unique();
PHP);

updateMigration('ingredients', <<<'PHP'
            $table->string('name');
            $table->string('quantity');
            $table->uuid('recipe_id');
            $table->float('cost')->nullable();
            $table->uuid('inventory_item_id')->nullable();
PHP);

updateMigration('inventory_items', <<<'PHP'
            $table->string('name');
            $table->float('stock')->default(0);
            $table->string('unit')->default('units');
            $table->float('min_stock')->default(10);
            $table->uuid('restaurant_id');
PHP);

updateMigration('staff', <<<'PHP'
            $table->string('name');
            $table->string('role')->default('Staff');
            $table->float('performance')->default(100);
            $table->uuid('restaurant_id');
PHP);

echo "Models and migrations updated.";
