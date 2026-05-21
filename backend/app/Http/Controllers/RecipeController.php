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