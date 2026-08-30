import { useState } from 'react';
import { Link, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Product {
    id: number;
    name: string;
    category_id: number;
    price: number;
    stock: number;
    satuan: string;
    deskripsi?: string;
}

interface Props {
    products: Product[];
}

export default function ProductIndex({ products }: Props) {
    const [sortBy, setSortBy] = useState('az');
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [productToDelete, setProductToDelete] = useState<Product | null>(null);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [productToView, setProductToView] = useState<Product | null>(null);

    const sortedProducts = [...products].sort((a, b) => {
        if (sortBy === 'az') return a.name.localeCompare(b.name);
        if (sortBy === 'za') return b.name.localeCompare(a.name);
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'stock-asc') return a.stock - b.stock;
        if (sortBy === 'stock-desc') return b.stock - a.stock;
        return 0;
    });

    const confirmDelete = (product: Product) => {
        setProductToDelete(product);
        setDeleteModalOpen(true);
    };

    const handleDelete = () => {
        if (productToDelete) {
            router.delete(route('products.destroy', productToDelete.id), {
                onSuccess: () => setDeleteModalOpen(false),
            });
        }
    };

    return (
        <AppLayout>
            <div className="mb-6">
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem><BreadcrumbLink href={route('dashboard')}>Dashboard</BreadcrumbLink></BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem><BreadcrumbPage>Produk</BreadcrumbPage></BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>

            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold tracking-tight">Daftar Produk</h1>
                <Link href={route('products.create')}>
                    <Button>+ Tambah Produk</Button>
                </Link>
            </div>

            <div className="mb-4 flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-700">Urutkan:</span>
                <select 
                    className="border rounded-md px-3 py-1.5 text-sm bg-white"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="az">Abjad (A - Z)</option>
                    <option value="za">Abjad (Z - A)</option>
                    <option value="price-asc">Harga (Termurah - Termahal)</option>
                    <option value="price-desc">Harga (Termahal - Termurah)</option>
                    <option value="stock-asc">Stok (Paling Sedikit - Terbanyak)</option>
                    <option value="stock-desc">Stok (Terbanyak - Paling Sedikit)</option>
                </select>
            </div>

            <div className="rounded-md border bg-white overflow-x-auto shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-3 font-medium text-gray-500">#</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Nama Produk</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Harga</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Stok</th>
                            <th className="px-6 py-3 font-medium text-gray-500">Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedProducts.length > 0 ? (
                            sortedProducts.map((product, index) => (
                                <tr key={product.id} className="border-b hover:bg-gray-50">
                                    <td className="px-6 py-4">{index + 1}</td>
                                    <td className="px-6 py-4 font-medium">{product.name}</td>
                                    <td className="px-6 py-4">Rp {Number(product.price).toLocaleString('id-ID')}</td>
                                    <td className="px-6 py-4">{product.stock} {product.satuan}</td>
                                    <td className="px-6 py-4 space-x-2">
                                        <button 
                                            onClick={() => { setProductToView(product); setViewModalOpen(true); }}
                                            className="text-green-600 hover:underline"
                                        >
                                            Lihat
                                        </button>
                                        <Link href={route('products.edit', product.id)} className="text-blue-600 hover:underline">Edit</Link>
                                        <button onClick={() => confirmDelete(product)} className="text-red-600 hover:underline">Hapus</button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-8 text-center text-gray-500">Belum ada produk.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Dialog open={deleteModalOpen} onOpenChange={setDeleteModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Konfirmasi Hapus</DialogTitle>
                        <DialogDescription>
                            Apakah Anda yakin ingin menghapus produk <b>{productToDelete?.name}</b>?
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="space-x-2">
                        <Button variant="secondary" onClick={() => setDeleteModalOpen(false)}>Tidak</Button>
                        <Button variant="destructive" onClick={handleDelete}>Ya, Hapus</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Detail Produk</DialogTitle>
                    </DialogHeader>
                    {productToView && (
                        <div className="space-y-3 text-sm py-2">
                            <p><b>Nama Produk:</b> {productToView.name}</p>
                            <p><b>Harga:</b> Rp {Number(productToView.price).toLocaleString('id-ID')}</p>
                            <p><b>Stok:</b> {productToView.stock} {productToView.satuan}</p>
                            <p><b>Deskripsi:</b> {productToView.deskripsi || '-'}</p>
                        </div>
                    )}
                    <DialogFooter>
                        <Button onClick={() => setViewModalOpen(false)}>Tutup</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </AppLayout>
    );
}