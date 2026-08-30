import { useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { FormEventHandler } from 'react';

interface Category {
    id: number;
    name: string; // PERHATIAN: Ubah jika nama kolom di database Anda adalah 'name' atau 'nama_kategori'
}

interface Props {
    categories: Category[];
}

export default function ProductCreate({ categories }: Props) {
    const { data, setData, post, processing, errors } = useForm({
        category_id: '',
        nama_produk: '',
        deskripsi: '',
        harga: '',
        stok: '',
        satuan: 'pcs',
        aktif: true as boolean, 
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/kasir/products');
    };

    return (
        <AppLayout>
            <div className="mb-6">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem><BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbLink href="/kasir/products">Produk</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbPage>Tambah</BreadcrumbPage></BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            <div className="bg-white p-6 rounded-md shadow-sm border max-w-2xl">
                <h1 className="text-2xl font-bold tracking-tight mb-6">Tambah Produk</h1>
                
                <form onSubmit={submit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="category_id">Kategori</Label>
                        <select 
                            id="category_id" 
                            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={data.category_id}
                            onChange={(e) => setData('category_id', e.target.value)}
                        >
                            <option value="" disabled>Pilih Kategori</option>
                            {categories && categories.length > 0 ? (
                                categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))
                            ) : (
                                <option value="" disabled>Kategori kosong, harap tambahkan kategori dulu</option>
                            )}
                        </select>
                        {errors.category_id && <p className="text-sm text-red-600">{errors.category_id}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="nama_produk">Nama Produk</Label>
                        <Input 
                            id="nama_produk" 
                            type="text" 
                            placeholder="Mie" 
                            value={data.nama_produk}
                            onChange={(e) => setData('nama_produk', e.target.value)}
                        />
                        {errors.nama_produk && <p className="text-sm text-red-600">{errors.nama_produk}</p>}
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="deskripsi">Deskripsi</Label>
                        <textarea
                            id="deskripsi"
                            placeholder="Opsional"
                            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={data.deskripsi}
                            onChange={(e) => setData('deskripsi', e.target.value)}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="harga">Harga (Rp)</Label>
                            <Input 
                                id="harga" 
                                type="number" 
                                placeholder="5000"
                                value={data.harga}
                                onChange={(e) => setData('harga', e.target.value)}
                            />
                            {errors.harga && <p className="text-sm text-red-600">{errors.harga}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="stok">Stok</Label>
                            <Input 
                                id="stok" 
                                type="number" 
                                placeholder="0"
                                value={data.stok}
                                onChange={(e) => setData('stok', e.target.value)}
                            />
                            {errors.stok && <p className="text-sm text-red-600">{errors.stok}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="satuan">Satuan</Label>
                        <select 
                            id="satuan" 
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            value={data.satuan}
                            onChange={(e) => setData('satuan', e.target.value)}
                        >
                            <option value="pcs">pcs</option>
                            <option value="porsi">porsi</option>
                            <option value="pack">pack</option>
                        </select>
                    </div>

                    <div className="flex items-center space-x-2 pt-2">
                        <Checkbox 
                            id="aktif" 
                            checked={data.aktif}
                            onCheckedChange={(checked) => setData('aktif', checked === true)}
                        />
                        <Label htmlFor="aktif" className="font-normal cursor-pointer">Aktif</Label>
                    </div>

                    <div className="pt-4">
                        <Button type="submit" variant="default" disabled={processing}>
                            Simpan
                        </Button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}