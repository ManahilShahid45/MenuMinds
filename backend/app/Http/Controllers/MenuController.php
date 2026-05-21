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