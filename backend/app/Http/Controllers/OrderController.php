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