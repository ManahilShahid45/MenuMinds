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