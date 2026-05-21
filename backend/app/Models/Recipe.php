<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Recipe extends Model {
    use HasUuids;
    protected $guarded = [];
    public function ingredients() { return $this->hasMany(Ingredient::class); }
    public function menuItem() { return $this->belongsTo(MenuItem::class); }
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
}