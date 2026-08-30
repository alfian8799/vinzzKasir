import { useState } from 'react';
import AppLayout from '@/layouts/app-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface Category {
    id: number;
    name: string;
    description?: string;
    status?: string;
}

interface Props {
    categories: Category[];
}

export default function CategoryIndex({ categories }: Props) {
    const { delete: destroy } = useForm();
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [categoryToView, setCategoryToView] = useState<Category | null>(null);

    const categoryList = Array.isArray(categories) ? categories : (categories as any)?.data || [];

    const handleDelete = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus kategori ini?')) {
            destroy(`/kasir/categories/${id}`);
        }
    };

    return (
        <AppLayout>
            <Head title="Daftar Kategori" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
                <div className="flex justify-between items-center mb-2">
                    <h1 className="text-2xl font-bold tracking-tight">Daftar Kategori</h1>
                    <Button asChild>
                        <Link href="/kasir/categories/create">Tambah Kategori</Link>
                    </Button>
                </div>

                <Card>
                    <CardHeader className="hidden">
                        <CardTitle>Daftar Kategori</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm text-gray-600">
                                <thead className="bg-white border-b text-xs uppercase text-gray-400 font-semibold tracking-wider">
                                    <tr>
                                        <th className="px-6 py-4">NAMA</th>
                                        <th className="px-6 py-4">DESKRIPSI</th>
                                        <th className="px-6 py-4">STATUS</th>
                                        <th className="px-6 py-4 text-right">AKSI</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100 bg-white">
                                    {categoryList && categoryList.length > 0 ? (
                                        categoryList.map((category) => (
                                            <tr key={category.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 font-medium text-gray-900">{category.name}</td>
                                                <td className="px-6 py-4 text-gray-500">{category.description || category.deskripsi || '-'}</td>
                                                <td className="px-6 py-4">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-600">
                                                        {category.status || 'Aktif'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-right space-x-3">
                                                    <button 
                                                        onClick={() => { setCategoryToView(category); setViewModalOpen(true); }}
                                                        className="text-green-600 hover:underline font-medium text-sm"
                                                    >
                                                        Lihat
                                                    </button>
                                                    <Link href={`/kasir/categories/${category.id}/edit`} className="text-blue-600 hover:underline font-medium text-sm">
                                                        Edit
                                                    </Link>
                                                    <button onClick={() => handleDelete(category.id)} className="text-red-600 hover:underline font-medium text-sm">
                                                        Hapus
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={4} className="px-6 py-8 text-center text-gray-400">Belum ada data kategori.</td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Dialog open={viewModalOpen} onOpenChange={setViewModalOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Detail Kategori</DialogTitle>
                    </DialogHeader>
                    {categoryToView && (
                        <div className="space-y-3 text-sm py-2">
                            <p><b>Nama Kategori:</b> {categoryToView.name}</p>
                            <p><b>Deskripsi:</b> {categoryToView.description || categoryToView.deskripsi || '-'}</p>
                            <p><b>Status:</b> {categoryToView.status || 'Aktif'}</p>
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