<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Jadwal_kelas extends Model
{
    protected $table = 'jadwal_kelas';

    protected $guarded = ['id'];

    public function kelas()
    {
        return $this->belongsTo(Kelas::class);
    }
}
