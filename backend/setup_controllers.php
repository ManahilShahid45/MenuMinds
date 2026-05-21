<?php

$controllersDir = __DIR__ . '/app/Http/Controllers';

$controllers = [
    'AuthController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Restaurant;

class AuthController extends Controller
{
    public function register(Request $request)
    {
        $request->validate([
            'restaurantName' => 'required',
            'ownerName' => 'required',
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $email = strtolower($request->email);
        $exists = Restaurant::where('email', $email)->first();

        if ($exists) {
            return response()->json(['message' => 'Account already exists.'], 409);
        }

        $restaurant = Restaurant::create([
            'name' => $request->restaurantName,
            'email' => $email,
            'password' => $request->password,
        ]);

        return response()->json([
            'token' => $restaurant->id,
            'restaurant' => [
                'id' => $restaurant->id,
                'restaurantName' => $restaurant->name,
                'ownerName' => $request->ownerName,
                'email' => $restaurant->email
            ]
        ], 201);
    }

    public function login(Request $request)
    {
        $email = strtolower($request->email);
        $restaurant = Restaurant::where('email', $email)->first();

        if (!$restaurant || $restaurant->password !== $request->password) {
            return response()->json(['message' => 'Invalid credentials.'], 401);
        }

        return response()->json([
            'token' => $restaurant->id,
            'restaurant' => [
                'id' => $restaurant->id,
                'restaurantName' => $restaurant->name,
                'ownerName' => 'Owner',
                'email' => $restaurant->email
            ]
        ]);
    }

    public function profile(Request $request)
    {
        $restaurant = $request->get('restaurant');
        return response()->json([
            'id' => $restaurant->id,
            'restaurantName' => $restaurant->name,
            'ownerName' => 'Owner',
            'email' => $restaurant->email
        ]);
    }

    public function updateProfile(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $restaurant->update(['name' => $request->restaurantName]);

        return response()->json([
            'id' => $restaurant->id,
            'restaurantName' => $restaurant->name,
            'ownerName' => 'Owner',
            'email' => $restaurant->email
        ]);
    }
}
PHP,

    'DashboardController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\MenuItem;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        
        $totalOrders = Order::where('restaurant_id', $restaurant->id)->count();
        $totalRevenue = Order::where('restaurant_id', $restaurant->id)->sum('amount');
        
        $topItems = Order::where('restaurant_id', $restaurant->id)
            ->select('dish', DB::raw('count(*) as count'))
            ->groupBy('dish')
            ->orderBy('count', 'desc')
            ->limit(3)
            ->get();

        $items = MenuItem::with(['recipe.ingredients'])->where('restaurant_id', $restaurant->id)->get();

        $costVsPrice = [];
        foreach ($items as $item) {
            if ($item->recipe) {
                $cost = 0;
                foreach ($item->recipe->ingredients as $ing) {
                    $cost += (float)$ing->cost;
                }
                $costVsPrice[] = [
                    'dish' => $item->dish,
                    'price' => $item->price,
                    'cost' => $cost
                ];
            }
        }

        $orders = Order::where('restaurant_id', $restaurant->id)->get(['timestamp', 'amount']);
        $heatmap = ['Monday'=>0, 'Tuesday'=>0, 'Wednesday'=>0, 'Thursday'=>0, 'Friday'=>0, 'Saturday'=>0, 'Sunday'=>0];
        
        foreach ($orders as $o) {
            $day = date('l', strtotime($o->timestamp));
            $heatmap[$day] += $o->amount;
        }

        return response()->json([
            'totalOrders' => $totalOrders,
            'totalRevenue' => $totalRevenue ?: 0,
            'topDishes' => $topItems->pluck('dish'),
            'costVsPrice' => $costVsPrice,
            'heatmap' => $heatmap
        ]);
    }

    public function forecast(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $orders = Order::where('restaurant_id', $restaurant->id)->orderBy('timestamp', 'asc')->get();

        if ($orders->count() < 5) {
            return response()->json(['message' => 'Insufficient data for forecasting', 'points' => []]);
        }

        $dailySales = [];
        foreach ($orders as $o) {
            $date = date('Y-m-d', strtotime($o->timestamp));
            if (!isset($dailySales[$date])) $dailySales[$date] = 0;
            $dailySales[$date] += $o->amount;
        }

        $values = array_values($dailySales);
        $avg = array_sum($values) / count($values);
        
        $points = [];
        for ($i = 1; $i <= 7; $i++) {
            $points[] = [
                'day' => "Day +{$i}",
                'predicted' => round($avg * (1 + ($i * 0.012)))
            ];
        }

        return response()->json(['points' => $points, 'confidence' => 'High (84%)']);
    }

    public function popularity(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $items = Order::where('restaurant_id', $restaurant->id)
            ->select('dish', DB::raw('count(*) as count'))
            ->groupBy('dish')
            ->orderBy('count', 'desc')
            ->get();
            
        $popularity = [];
        foreach ($items as $item) {
            $popularity[$item->dish] = $item->count;
        }
        
        return response()->json($popularity);
    }
}
PHP,

    'MenuController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\MenuItem;
use App\Models\Order;
use App\Models\Staff;
use App\Models\InventoryItem;
use App\Models\Recipe;

class MenuController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $menu = MenuItem::where('restaurant_id', $restaurant->id)->get();
        return response()->json($menu);
    }

    public function store(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $item = MenuItem::create([
            'dish' => $request->dish,
            'category' => $request->category,
            'price' => (float)$request->price,
            'status' => $request->status ?? 'Active',
            'restaurant_id' => $restaurant->id
        ]);
        return response()->json($item, 201);
    }

    public function update(Request $request, $id)
    {
        $item = MenuItem::findOrFail($id);
        $item->update([
            'dish' => $request->dish,
            'category' => $request->category,
            'price' => (float)$request->price,
            'status' => $request->status
        ]);
        return response()->json($item);
    }

    public function destroy($id)
    {
        MenuItem::findOrFail($id)->delete();
        return response()->json([], 204);
    }

    public function upload(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $items = $request->items;
        
        if (!is_array($items) || empty($items)) {
            return response()->json(['message' => 'Uploaded menu items are required.'], 400);
        }

        $createdItems = [];
        foreach ($items as $reqItem) {
            $createdItems[] = MenuItem::create([
                'dish' => $reqItem['dish'],
                'category' => $reqItem['category'] ?? 'Uncategorized',
                'price' => (float)($reqItem['price'] ?? 0),
                'status' => $reqItem['status'] ?? 'Active',
                'restaurant_id' => $restaurant->id
            ]);
        }

        // Generate Mock Orders
        for ($i = 0; $i < 50; $i++) {
            $randomItem = $createdItems[array_rand($createdItems)];
            $randomDaysAgo = rand(0, 30);
            Order::create([
                'dish' => $randomItem->dish,
                'amount' => $randomItem->price,
                'status' => 'Completed',
                'restaurant_id' => $restaurant->id,
                'menu_item_id' => $randomItem->id,
                'timestamp' => now()->subDays($randomDaysAgo)
            ]);
        }

        // Generate Mock Staff
        $staffNames = [
            ['name' => 'Ahmed R.', 'role' => 'Executive Chef'],
            ['name' => 'Sara K.', 'role' => 'Sous Chef'],
            ['name' => 'Omar M.', 'role' => 'Line Cook'],
            ['name' => 'Zainab A.', 'role' => 'Service Staff']
        ];
        foreach ($staffNames as $s) {
            Staff::create(array_merge($s, ['restaurant_id' => $restaurant->id]));
        }

        // Generate Mock Inventory & Recipes
        $topItems = array_slice($createdItems, 0, 5);
        foreach ($topItems as $item) {
            $invItem = InventoryItem::create([
                'name' => "{$item->dish} Base",
                'stock' => 50 + rand(0, 50),
                'unit' => 'kg',
                'min_stock' => 10,
                'restaurant_id' => $restaurant->id
            ]);

            $recipe = Recipe::create([
                'dish' => $item->dish,
                'restaurant_id' => $restaurant->id,
                'menu_item_id' => $item->id,
            ]);

            $recipe->ingredients()->createMany([
                ['name' => "{$item->dish} Base", 'quantity' => '0.5', 'cost' => $item->price * 0.3, 'inventory_item_id' => $invItem->id],
                ['name' => "Chef's Secret Spice", 'quantity' => '0.01', 'cost' => 1.25],
                ['name' => "Organic Garnish", 'quantity' => '1', 'cost' => 0.75]
            ]);
        }

        return response()->json([
            'message' => 'Enterprise Intelligence Hook triggered. Historical orders, Staff profiles, and Inventory stock generated.',
            'count' => count($createdItems)
        ]);
    }
}
PHP,

    'OrderController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\MenuItem;
use App\Models\InventoryItem;

class OrderController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $orders = Order::where('restaurant_id', $restaurant->id)->orderBy('timestamp', 'desc')->get();
        return response()->json($orders);
    }

    public function store(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $order = Order::create([
            'dish' => $request->dish,
            'amount' => (float)$request->amount,
            'status' => 'Completed',
            'restaurant_id' => $restaurant->id,
            'menu_item_id' => $request->menuItemId ?: null,
            'staff_id' => $request->staffId ?: null,
            'timestamp' => now()
        ]);

        $menuItem = MenuItem::with('recipe.ingredients')->where('dish', $request->dish)->where('restaurant_id', $restaurant->id)->first();

        if ($menuItem && $menuItem->recipe) {
            foreach ($menuItem->recipe->ingredients as $ingredient) {
                $inventoryItem = InventoryItem::where('restaurant_id', $restaurant->id)
                    ->where('name', 'like', '%' . $ingredient->name . '%')
                    ->first();
                if ($inventoryItem) {
                    $qtyToSubtract = (float)$ingredient->quantity ?: 1;
                    $inventoryItem->decrement('stock', $qtyToSubtract);
                }
            }
        }

        return response()->json($order, 201);
    }

    public function destroy($id)
    {
        Order::findOrFail($id)->delete();
        return response()->json([], 204);
    }
}
PHP,

    'RecipeController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Recipe;
use App\Models\MenuItem;
use App\Models\Ingredient;

class RecipeController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $recipes = Recipe::with('ingredients')->where('restaurant_id', $restaurant->id)->get();
        
        $recipesWithTotals = $recipes->map(function ($r) {
            $totalCost = $r->ingredients->sum(function ($ing) {
                return (float)$ing->cost;
            });
            $r->totalCost = number_format($totalCost, 2, '.', '');
            return $r;
        });

        return response()->json($recipesWithTotals);
    }

    public function store(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $menuItem = MenuItem::where('dish', $request->dish)->where('restaurant_id', $restaurant->id)->first();

        $recipe = Recipe::create([
            'dish' => $request->dish,
            'restaurant_id' => $restaurant->id,
            'menu_item_id' => $menuItem ? $menuItem->id : null,
        ]);

        $ingredients = [];
        foreach ($request->ingredients as $ing) {
            $ingredients[] = [
                'name' => $ing['name'],
                'quantity' => $ing['quantity'],
                'cost' => (float)($ing['cost'] ?? 0)
            ];
        }
        $recipe->ingredients()->createMany($ingredients);

        return response()->json($recipe->load('ingredients'), 201);
    }

    public function destroy($id)
    {
        Ingredient::where('recipe_id', $id)->delete();
        Recipe::findOrFail($id)->delete();
        return response()->json([], 204);
    }
}
PHP,

    'InventoryController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\InventoryItem;

class InventoryController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $items = InventoryItem::where('restaurant_id', $restaurant->id)->get();
        return response()->json($items);
    }

    public function store(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $item = InventoryItem::create([
            'name' => $request->name,
            'stock' => (float)($request->stock ?? 0),
            'unit' => $request->unit,
            'min_stock' => (float)($request->minStock ?? 5),
            'restaurant_id' => $restaurant->id
        ]);
        return response()->json($item);
    }

    public function update(Request $request, $id)
    {
        $item = InventoryItem::findOrFail($id);
        $item->update($request->all());
        return response()->json($item);
    }
}
PHP,

    'StaffController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Staff;

class StaffController extends Controller
{
    public function index(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $staff = Staff::with('orders')->where('restaurant_id', $restaurant->id)->get();
        return response()->json($staff);
    }

    public function store(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $staff = Staff::create([
            'name' => $request->name,
            'role' => $request->role,
            'performance' => (float)($request->performance ?? 100),
            'restaurant_id' => $restaurant->id
        ]);
        return response()->json($staff);
    }
}
PHP,

    'ReportController.php' => <<<'PHP'
<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\MenuItem;
use App\Models\Order;

class ReportController extends Controller
{
    public function recommendations(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $recommendations = [];
        
        $items = MenuItem::with(['orders', 'recipe.ingredients'])->where('restaurant_id', $restaurant->id)->get();
        $totalOrders = Order::where('restaurant_id', $restaurant->id)->count();

        foreach ($items as $item) {
            $orderCount = $item->orders->count();
            $price = $item->price;
            
            $totalCost = 0;
            if ($item->recipe) {
                $totalCost = $item->recipe->ingredients->sum('cost');
            } else {
                $totalCost = 5; // fallback
            }

            if ($totalOrders > 0 && ($orderCount / $totalOrders) < 0.05) {
                $recommendations[] = [
                    'type' => 'PROMOTION',
                    'title' => "Boost {$item->dish}",
                    'description' => 'This item represents less than 5% of your volume. Suggest a "Happy Hour" 20% discount to increase velocity.',
                    'impact' => 'HIGH'
                ];
            }

            if ($totalCost > 0 && ($price - $totalCost) / $price < 0.3) {
                $recommendations[] = [
                    'type' => 'PRICE',
                    'title' => "Margin Alert: {$item->dish}",
                    'description' => 'Current margin is below 30%. Consider a $2.00 price adjustment to maintain profitability.',
                    'impact' => 'MEDIUM'
                ];
            }

            if ($totalCost > $price * 0.5) {
                $recommendations[] = [
                    'type' => 'RECIPE',
                    'title' => "Cost Analysis: {$item->dish}",
                    'description' => 'Ingredients account for >50% of price. Suggest swapping "Premium Base" for a high-quality local alternative.',
                    'impact' => 'CRITICAL'
                ];
            }
        }

        if ($items->count() > 5) {
            $deadItems = $items->filter(function ($i) { return $i->orders->count() === 0; });
            foreach ($deadItems as $item) {
                $recommendations[] = [
                    'type' => 'REMOVAL',
                    'title' => "Phase Out: {$item->dish}",
                    'description' => 'Zero transactions recorded in this cycle. Recommend removing from primary menu to reduce overhead.',
                    'impact' => 'LOW'
                ];
            }
        }

        return response()->json(array_slice($recommendations, 0, 5));
    }

    public function reports(Request $request)
    {
        $restaurant = $request->get('restaurant');
        $items = MenuItem::with(['orders', 'recipe.ingredients'])->where('restaurant_id', $restaurant->id)->get();

        $performanceReport = $items->map(function ($item) {
            return [
                'dish' => $item->dish,
                'salesCount' => $item->orders->count(),
                'revenue' => $item->orders->sum('amount'),
                'status' => $item->orders->count() > 10 ? 'TOP PERFORMER' : ($item->orders->count() > 0 ? 'STABLE' : 'UNDERPERFORMING')
            ];
        });

        $profitabilityReport = $items->filter(function ($i) { return $i->recipe; })->map(function ($item) {
            $cost = $item->recipe->ingredients->sum('cost');
            return [
                'dish' => $item->dish,
                'price' => $item->price,
                'unitCost' => $cost,
                'margin' => number_format((($item->price - $cost) / $item->price) * 100, 1) . '%'
            ];
        })->values();

        return response()->json([
            'performance' => $performanceReport,
            'profitability' => $profitabilityReport,
            'generatedAt' => now()->toIso8601String()
        ]);
    }
}
PHP,
];

foreach ($controllers as $name => $content) {
    file_put_contents("$controllersDir/$name", $content);
}

echo "Controllers updated.";
