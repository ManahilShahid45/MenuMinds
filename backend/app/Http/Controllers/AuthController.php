<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Restaurant;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Log;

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

        $email = strtolower(trim($request->email));
        $password = trim($request->password);
        
        $exists = Restaurant::where('email', $email)->first();

        if ($exists) {
            Log::info("Registration failed: Account already exists for {$email}");
            return response()->json(['message' => 'Account already exists.'], 409);
        }

        $restaurant = Restaurant::create([
            'name' => trim($request->restaurantName),
            'email' => $email,
            'password' => Hash::make($password),
        ]);

        return response()->json([
            'token' => $restaurant->id,
            'restaurant' => [
                'id' => $restaurant->id,
                'restaurantName' => $restaurant->name,
                'ownerName' => trim($request->ownerName),
                'email' => $restaurant->email
            ]
        ], 201);
    }

    public function login(Request $request)
    {
        $email = strtolower(trim($request->email));
        $password = trim($request->password);
        
        $restaurant = Restaurant::where('email', $email)->first();

        if (!$restaurant || !Hash::check($password, $restaurant->password)) {
            Log::warning("Login failed for email: {$email}");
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