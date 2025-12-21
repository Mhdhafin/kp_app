<?php

namespace App\Http\Controllers;

use App\Models\Mahasiswa;
use App\Models\Mata_kuliah;
use App\Models\Pengajuan_kelas;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class PengajuanKelasPenggantiController extends Controller
{
/**
     * Tampilkan daftar pengajuan milik mahasiswa
     */
     public function index()
    {
        $mahasiswa = auth()->user();

        if (! $mahasiswa) {
            abort(403, 'Data mahasiswa tidak ditemukan');
        }

        // Pengajuan_kelas::with('mataKuliah')
        //     ->where('mahasiswa_id', $mahasiswa->id)
        //     ->latest()
        //     ->get();

        $pengajuan = Pengajuan_kelas::with('mahasiswa','mataKuliah')
                    ->latest()
                    ->take(5)
                    ->get();

        $mataKuliah = Mata_kuliah::all();

        return Inertia::render('mahasiswa/pengajuan/index', [
            'breadcrumbs' => [
                 ['label' => 'Dashboar Mahasiswa', 'url' => route('dashboard.index')],
                ['label' => 'Ajukan Kelas Pengganti', 'url' => route('pengajuan-kelas.index')],
                ],
            'pengajuan'  => $pengajuan,
            'mahasiswa'  => $mahasiswa,
            'mataKuliah' => $mataKuliah,
        ]);
    }

    /**
     * Simpan pengajuan kelas baru
     */
    public function store(Request $request)
    {
         $validated = $request->validate([
        'mata_kuliah_id'    => ['required', 'exists:mata_kuliahs,id'],
        'tanggal_diinginkan'=> ['required', 'date'],
        'jam_mulai'         => ['required', 'date_format:H:i'],
        'jam_selesai'       => ['required', 'date_format:H:i'],
        'alasan'            => ['required', 'string', 'max:255'],
    ]);

    Pengajuan_kelas::create([
        'mahasiswa_id'      => Auth::user()->mahasiswa->id,
        'mata_kuliah_id'    => $validated['mata_kuliah_id'],
        'tanggal_diinginkan'=> $validated['tanggal_diinginkan'],
        'jam_mulai'         => $validated['jam_mulai'],
        'jam_selesai'       => $validated['jam_selesai'],
        'alasan'            => $validated['alasan'],
        'status'            => 'pending',
    ]);

    return redirect()->route('pengajuan-kelas.index')
        ->with('success', 'Pengajuan kelas berhasil dikirim');
    }

    /**
     * Update status (untuk admin / akademik)
     */
    public function updateStatus(Request $request, Pengajuan_kelas $pengajuanKelas)
    {
        $request->validate([
            'status' => ['required', 'in:pending,disetujui,ditolak'],
        ]);

        $pengajuanKelas->update([
            'status' => $request->status,
        ]);

        return back()->with('success', 'Status pengajuan diperbarui');
    }

    /**
     * Hapus pengajuan (opsional)
     */
    public function destroy(Pengajuan_kelas $pengajuanKelas)
    {
        // hanya pemilik
        if ($pengajuanKelas->mahasiswa_id !== Auth::id()) {
            abort(403);
        }

        $pengajuanKelas->delete();

        return back()->with('success', 'Pengajuan berhasil dihapus');
    }

     
}
