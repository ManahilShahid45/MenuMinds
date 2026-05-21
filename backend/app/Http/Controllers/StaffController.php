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