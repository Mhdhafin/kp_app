import { router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import AppLayout from "@/layouts/app-layout";
import ModalForm from "@/components/modal-form";

type Kelas = {
    id: number;
    kode_kelas: string;
};

type Jadwal = {
    id: number;
    kelas: {
        kode_kelas: string;
    };
    hari: "senin" | "selasa" | "rabu" | "kamis" | "jumat";
    jam_mulai: string;
    jam_selesai: string;
    status: "terpakai" | "kosong";
};

type Props = {
    jadwal: Jadwal[];
    kelas: Kelas[];
};

export default function JadwalKelas({ jadwal, kelas }: Props) {
    return (
        <div className="p-6">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">Data Jadwal Kelas</h1>
                <ModalForm
                    title="Tambah Jadwal"
                    subtitle="Form Jadwal Kelas"
                    description="Isi data jadwal kelas"
                    kelas={kelas}
                    onChangeKelas={(val) => console.log("kelas:", val)}
                    onChangeHari={(val) => console.log("hari:", val)}
                    onChangeStatus={(val) => console.log("status:", val)}
                />
            </div>

            <div className="bg-white shadow rounded">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b bg-gray-100 text-left">
                            <th className="p-3">Kelas</th>
                            <th className="p-3">Hari</th>
                            <th className="p-3">Jam Mulai</th>
                            <th className="p-3">Jam Selesai</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {jadwal.map((item) => (
                            <tr key={item.id} className="border-b">
                                <td className="p-3">{item.kelas.kode_kelas}</td>
                                <td className="p-3">{item.hari}</td>
                                <td className="p-3">{item.jam_mulai}</td>
                                <td className="p-3">{item.jam_selesai}</td>
                                <td className="p-3">{item.status}</td>
                                <td className="p-3 flex items-center gap-2">
                                    <Button size="sm">Edit</Button>
                                    <Button size="sm" variant="destructive">
                                        Hapus
                                    </Button>
                                </td>
                            </tr>
                        ))}
                        {/* <tr className="border-b">
                            <td className="p-3">Kelas A</td>
                            <td className="p-3">Senin</td>
                            <td className="p-3">08:00</td>
                            <td className="p-3">10:00</td>
                            <td className="p-3">Aktif</td>
                            <td className="p-3 flex items-center gap-2">
                                <Button size="sm">Edit</Button>
                                <Button size="sm" variant="destructive">
                                    Hapus
                                </Button>
                            </td>
                        </tr> */}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

JadwalKelas.layout = (page: React.ReactNode) => <AppLayout>{page}</AppLayout>;
