<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;

class Order extends Model {
    use HasUuids;
    protected $guarded = [];
    public function menuItem() { return $this->belongsTo(MenuItem::class); }
    public function restaurant() { return $this->belongsTo(Restaurant::class); }
    public function staff() { return $this->belongsTo(Staff::class); }
}