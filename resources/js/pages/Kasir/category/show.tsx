import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

interface Category {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
}

interface Props {
    category: Category;
}

export default function CategoryShow({ category }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kategori', href: '/kasir/categories' },
        { title: category.name, href: `/kasir/categories/${category.id}` },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={category.name} />
            <div className="p-6 max-w-2xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-xl font-bold">{category.name}</h1>
                    <Link href={route('kasir.categories.index')} className="text-sm text-blue-600 hover:underline">
                        Kembali
                    </Link>
                </div>

                <div className="rounded-lg bg-white p-6 shadow">
                    <dl className="space-y-4">
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Deskripsi</dt>
                            <dd>{category.description || '-'}</dd>
                        </div>
                        <div>
                            <dt className="text-sm font-medium text-gray-500">Status</dt>
                            <dd>{category.is_active ? 'Aktif' : 'Non-aktif'}</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </AppLayout>
    );
}
