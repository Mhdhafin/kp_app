<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Jadwal_kelas;

class JadwalKelasController extends Controller
{
    public function index()
    {

        $jadwalKelas = Jadwal_kelas::with('kelas')->latest()->get();

        return inertia('admin/jadwalKelas/index', [
            'jadwal' => $jadwalKelas
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'kelas_id'   => ['required','exists:kelas,id'],
            'hari'       => ['required','in:senin,selasa,rabu,kamis,jumat'],
            'jam_mulai'  => ['required','date_format:H:i'],
            'jam_selesai'=> ['required','date_format:H:i', 'after:jam_mulai'],
            'status'     => ['required','in:terpakai,kosong'],

        ]);

        Jadwal_kelas::create($validated);

        return redirect()->back()
                         ->with('success', 'Jadwal kelas berhasil ditambahkan.');


    }
}
