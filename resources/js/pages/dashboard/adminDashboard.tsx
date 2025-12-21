import { DashboardStat } from "@/components/dashboard-stats";
import { Card, CardContent } from "@/components/ui/card";
import { Table } from "@/components/ui/table";
import AppLayout from "@/layouts/app-layout";
type Props = {
    stats: {
        total_pengajuan: number;
        pending: number;
        diterima: number;
        kelas_kosong: number;
    };
    latestPengajuan: any[];
};

export default function AdminDashboard({ stats, latestPengajuan }: Props) {
    return (
        <div className="p-6 space-y-6">
            <h1 className="text-2xl font-bold">Dashboard Akademik</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <DashboardStat
                    title="Total Pengajuan"
                    value={stats.total_pengajuan}
                />
                <DashboardStat title="Pending" value={stats.pending} />
                <DashboardStat title="Diterima" value={stats.diterima} />
                <DashboardStat
                    title="Kelas Kosong"
                    value={stats.kelas_kosong}
                />
            </div>

            <Card>
                <CardContent className="p-4">
                    <h2 className="font-semibold mb-2">Pengajuan Terbaru</h2>

                    <Table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 text-left border-b border-gray-200">
                                    Mahasiswa
                                </th>
                                <th className="px-4 py-2 text-left border-b border-gray-200">
                                    Mata Kuliah
                                </th>
                                <th className="px-4 py-2 text-left border-b border-gray-200">
                                    Status
                                </th>
                                <th className="px-4 py-2 text-left border-b border-gray-200">
                                    Aksi
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {latestPengajuan.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={3}
                                        className="px-4 py-3 text-center text-gray-500 border-b border-gray-200"
                                    >
                                        Belum ada pengajuan
                                    </td>
                                </tr>
                            ) : (
                                latestPengajuan.map((p) => (
                                    <tr key={p.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-2 border-b border-gray-200">
                                            {p.mahasiswa.nama}
                                        </td>
                                        <td className="px-4 py-2 border-b border-gray-200">
                                            {p.mata_kuliah.nama}
                                        </td>
                                        <td
                                            className={`px-4 py-2 border-b border-gray-200 font-semibold ${
                                                p.status === "approved"
                                                    ? "text-red-600"
                                                    : "text-green-600"
                                            }`}
                                        >
                                            {p.status === "approved"
                                                ? "Diterima"
                                                : p.status === "pending"
                                                  ? "Pending"
                                                  : "Ditolak"}
                                            {/* {p.status === "approved"
                                                ? "Ditolak"
                                                : "Diterima"} */}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}

AdminDashboard.layout = (page: any) => <AppLayout>{page}</AppLayout>;
