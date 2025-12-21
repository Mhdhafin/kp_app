import { router } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import AppLayout from "@/layouts/app-layout";

type Pengajuan = {
    id: number;
    // mata_kuliah: number
    kelas: string;
    alasan: string;
    status: string;
    mahasiswa: {
        nama: string;
        nim: string;
        prodi: string;
    };
    mata_kuliah: {
        nama: string;
    };
};

export default function AdminPengajuan({
    pengajuan,
}: {
    pengajuan: Pengajuan[];
}) {
    const updateStatus = (id: number, status: "approved" | "rejected") => {
        router.patch(`/admin/pengajuan/${id}/status`, { status });
    };
    console.log(pengajuan);
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">
                Data Pengajuan Mahasiswa
            </h1>
            <div className="bg-white shadow rounded">
                <table className="w-full border-collapse">
                    <thead>
                        <tr className="border-b bg-gray-100 text-left">
                            <th className="p-3">Mahasiswa</th>
                            <th className="p-3">Prodi</th>
                            <th className="p-3">Mata Kuliah</th>
                            <th className="p-3">Alasan</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {pengajuan.map((item) => (
                            <tr key={item.id} className="border-b">
                                <td className="p-3 font-medium">
                                    {item.mahasiswa.nama}
                                </td>
                                <td className="p-3">{item.mahasiswa.prodi}</td>
                                <td className="p-3">{item.mata_kuliah.nama}</td>
                                <td className="p-3">{item.alasan}</td>
                                <td className="p-3 ">{item.status}</td>
                                <td className="p-3 flex items-center gap-2">
                                    <Button
                                        size="sm"
                                        disabled={item.status !== "pending"}
                                        onClick={() =>
                                            updateStatus(item.id, "approved")
                                        }
                                    >
                                        Approve
                                    </Button>

                                    <Button
                                        size="sm"
                                        variant="destructive"
                                        disabled={item.status !== "pending"}
                                        onClick={() =>
                                            updateStatus(item.id, "rejected")
                                        }
                                    >
                                        Reject
                                    </Button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

AdminPengajuan.layout = (page: React.ReactNode) => (
    <AppLayout>{page}</AppLayout>
);
