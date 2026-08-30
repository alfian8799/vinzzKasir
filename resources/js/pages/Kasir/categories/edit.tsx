import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { FormEventHandler } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

interface Category {
    id: number;
    name: string;
    description: string | null;
    is_active: boolean;
}

interface Props {
    category: Category;
}

export default function Edit({ category }: Props) {
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Dashboard', href: '/dashboard' },
        { title: 'Kategori', href: '/kasir/categories' },
        { title: 'Edit', href: "/kasir/categories//edit" },
    ];

    const { data, setData, put, processing, errors } = useForm({
        name: category.name || '',
        description: category.description || '',
        is_active: Boolean(category.is_active),
    });

    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('kasir.categories.update', category.id));
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Category" />
            <div className="p-6">
                <div className="max-w-xl">
                    <h1 className="text-2xl font-bold text-gray-900 mb-6">
                        Edit Category
                    </h1>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                                Category Name
                            </label>
                            <input id="name" type="text" value={data.name} autoFocus onChange={(e) => setData('name', e.target.value)} className="block w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                        </div>

                        {/* Description */}
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                                Description
                            </label>
                            <textarea id="description" value={data.description} rows={4} placeholder="Optional" onChange={(e) => setData('description', e.target.value)} className="block w-full border border-gray-300 rounded-md px-3 py-2 text-sm text-gray-900 resize-y placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                            {errors.description && <p className="mt-1 text-xs text-red-500">{errors.description}</p>}
                        </div>

                        {/* Active */}
                        <div className="flex items-center gap-2">
                            <input id="is_active" type="checkbox" checked={data.is_active} onChange={(e) => setData('is_active', e.target.checked)} className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 cursor-pointer accent-blue-600" />
                            <label htmlFor="is_active" className="text-sm font-medium text-gray-700 cursor-pointer select-none">
                                Active
                            </label>
                        </div>

                        {/* Submit */}
                        <div className="flex items-center gap-3 pt-2">
                            <button type="submit" disabled={processing} className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-60 text-white text-sm font-medium px-5 py-2 rounded-md transition-colors cursor-pointer">
                                {processing ? 'Updating...' : 'Update'}
                            </button>
                            <Link href={route('kasir.categories.index')} className="text-sm text-gray-600 hover:text-gray-900 underline">
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
