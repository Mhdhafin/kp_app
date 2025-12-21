<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Pengajuan_kelas extends Model
{
    protected $table = 'pengajuan_kelas';

   protected $fillable = [
        'mahasiswa_id',
        'mata_kuliah_id',
        'tanggal_diinginkan',
        'jam_mulai',
        'jam_selesai',
        'alasan',
        'status',
    ];

    public function mahasiswa()
    {
        return $this->belongsTo(Mahasiswa::class, 'mahasiswa_id', 'id');
    }

    public function mataKuliah()
    {
        return $this->belongsTo(Mata_kuliah::class, 'mata_kuliah_id', 'id');
    }

    public function persetujuan()
    {
        return $this->hasOne(Persetujuan_kelas::class);
    }
}
