<?php

namespace App\Http\Controllers;

use App\Models\Jadwal_kelas;
use App\Models\Pengajuan_kelas;
use App\Models\JadwalKelas;
use App\Models\Persetujuan_kelas;
use App\Models\PersetujuanPengajuan;
use Illuminate\Http\Request;
use DB;
use Illuminate\Support\Facades\DB as FacadesDB;
use Inertia\Inertia;

class AdminPengajuanController extends Controller
{
    /**
     * List semua pengajuan mahasiswa
     */
    public function index()
    {
        $pengajuan = Pengajuan_kelas::with(['mahasiswa', 'mataKuliah'])->latest()->get();
        return Inertia::render('admin/pengajuan/index', [
            'pengajuan' => $pengajuan,
            'breadcrumbs' => [
                 ['label' => 'Ajukan Penggantian Kelas', 'url' => route('dashboard.index')],
                ['label' => 'Pengajuan Admin', 'url' => route('admin.pengajuan.index')],
            ]
        ]);
    }

    /**
     * Approve / Reject pengajuan
     */
  public function updateStatus(Request $request, $id)
{
     $request->validate([
        'status' => ['required', 'in:pending,approved,rejected'],
    ]);

    $pengajuanKelas = Pengajuan_kelas::find($id);

    if ($request->status === 'approved') {
        Persetujuan_kelas::create([
            'pengajuan_id'   => $pengajuanKelas->id,
            'kelas_id'       => $pengajuanKelas->kelas_id ?? null, // pastikan ada relasi kelas
            'jadwal_kelas_id'=> $pengajuanKelas->jadwal_kelas_id ?? null, // pastikan ada relasi jadwal
            'admin_akademik' => auth()->user(), // admin yang menyetujui
            'tanggal_disetujui' => now(),
        ]);

        $pengajuanKelas->update([
            'status' => 'diterima',
        ]);
    } elseif ($request->status === 'rejected') {
        $pengajuanKelas->update([
            'status' => 'ditolak',
        ]);
    }

    return back()->with('success', 'Status pengajuan diperbarui');
}



}
