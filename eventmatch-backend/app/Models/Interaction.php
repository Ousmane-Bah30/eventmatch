<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Interaction extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'event_id',
        'type'
    ];

    // L'utilisateur qui fait l'action
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // L'événement concerné
    public function event()
    {
        return $this->belongsTo(Event::class);
    }
}