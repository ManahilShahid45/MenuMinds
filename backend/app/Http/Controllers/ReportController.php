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