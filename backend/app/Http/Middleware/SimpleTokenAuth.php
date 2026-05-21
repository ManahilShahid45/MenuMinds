<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;
use App\Models\Restaurant;

class SimpleTokenAuth
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $token = $request->bearerToken();

        if (!$token) {
            \Log::info("Auth failed: No token provided");
            return response()->json(['message' => 'Unauthorized'], 401);
        }

        try {
            $restaurant = Restaurant::find($token);

            if (!$restaurant) {
                \Log::info("Auth failed: User {$token} not found");
                return response()->json(['message' => 'Unauthorized'], 401);
            }

            // Bind to request attributes
            $request->attributes->add(['restaurant' => $restaurant]);

            return $next($request);
        } catch (\Exception $e) {
            \Log::error("Auth error: " . $e->getMessage());
            return response()->json(['message' => 'Internal server error'], 500);
        }
    }
}
