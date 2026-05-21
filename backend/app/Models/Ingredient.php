<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Ingredient extends Model {
    use HasUuids;
    protected $guarded = [];
    public function recipe() { return $this->belongsTo(Recipe::class); }
    public function inventoryItem() { return $this->belongsTo(InventoryItem::class); }
}