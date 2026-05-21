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