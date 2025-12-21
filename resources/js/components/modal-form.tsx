// components/ModalForm.tsx
import { Button } from "./ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogClose,
} from "./ui/dialog";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";

interface Props {
    title: string;
    subtitle: string;
    description: string;
    kelas: { id: string | number; kode_kelas: string }[];
    valueKelas?: string;
    onChangeKelas: (val: string) => void;
    valueHari?: string;
    onChangeHari: (val: string) => void;
    valueStatus?: string;
    onChangeStatus: (val: string) => void;
}

export default function ModalForm({
    title,
    subtitle,
    description,
    kelas,
    valueKelas,
    onChangeKelas,
    valueHari,
    onChangeHari,
    valueStatus,
    onChangeStatus,
}: Props) {
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button variant="outline">{title}</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>{subtitle}</DialogTitle>
                        <DialogDescription>{description}</DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4">
                        {/* Kelas */}
                        <div className="grid gap-2">
                            <Label>Kelas</Label>
                            <Select
                                onValueChange={onChangeKelas}
                                value={valueKelas}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih kelas" />
                                </SelectTrigger>
                                <SelectContent>
                                    {kelas.map((kel) => (
                                        <SelectItem
                                            key={kel.id}
                                            value={String(kel.id)}
                                        >
                                            {kel.nama}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Hari */}
                        <div className="grid gap-2">
                            <Label>Hari</Label>
                            <Select
                                onValueChange={onChangeHari}
                                value={valueHari}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih hari" />
                                </SelectTrigger>
                                <SelectContent>
                                    {[
                                        "Senin",
                                        "Selasa",
                                        "Rabu",
                                        "Kamis",
                                        "Jumat",
                                    ].map((h) => (
                                        <SelectItem key={h} value={h}>
                                            {h}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>

                        {/* Jam Mulai */}
                        <div className="grid gap-2">
                            <Label>Jam Mulai</Label>
                            <Input type="time" name="jam_mulai" />
                        </div>

                        {/* Jam Selesai */}
                        <div className="grid gap-2">
                            <Label>Jam Selesai</Label>
                            <Input type="time" name="jam_selesai" />
                        </div>

                        {/* Status */}
                        <div className="grid gap-2">
                            <Label>Status</Label>
                            <Select
                                onValueChange={onChangeStatus}
                                value={valueStatus}
                            >
                                <SelectTrigger className="w-full">
                                    <SelectValue placeholder="Pilih status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="terpakai">
                                        Terpakai
                                    </SelectItem>
                                    <SelectItem value="kosong">
                                        Kosong
                                    </SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <Button type="submit">Simpan</Button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    );
}
