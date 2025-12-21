<?php

namespace App\Http\Controllers;

use App\Models\Jadwal_kelas;
use App\Models\Pengajuan_kelas;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $role = $request->user()->role;

        if ($role === 'admin' || $role === 'akademik') {
            return inertia('dashboard/adminDashboard', [
                'breadcrumbs' => [
                 ['label' => 'Manajemen Pengajuan', 'url' => route('pengajuan-kelas.index')],
                ['label' => 'Dashboard admin', 'url' => route('dashboard.index')],
                ],
                'stats' => [
                    'total_pengajuan' => Pengajuan_kelas::count(),
                    'pending' => Pengajuan_kelas::where('status','pending')->count(),
                    'diterima' => Pengajuan_kelas::where('status','diterima')->count(),
                    'kelas_kosong' => Jadwal_kelas::where('status','kosong')->count(),
                ],
                'latestPengajuan' => Pengajuan_kelas::with('mahasiswa','mataKuliah')
                    ->latest()
                    ->get(),
            ]);
        }

        if ($role === 'mahasiswa'){

            return inertia('dashboard/mahasiswaDashboard', [
                'breadcrumbs' => [
                 ['label' => 'Ajukan Penggantian Kelas', 'url' => route('pengajuan-kelas.index')],
                ['label' => 'Dashboard Mahasiswa', 'url' => route('dashboard.index')],
                ],
            'stats' => [
                'total_pengajuan' => Pengajuan_kelas::count(),
                'pending' => Pengajuan_kelas::where('status','pending')->count(),
                'diterima' => Pengajuan_kelas::where('status','diterima')->count(),
                'ditolak' => Pengajuan_kelas::where('status','ditolak')->count(),
            ],
            'latestPengajuan' => Pengajuan_kelas::with('mahasiswa','mataKuliah')
                ->latest()
                ->get(),
        ]);
        }
    }
}