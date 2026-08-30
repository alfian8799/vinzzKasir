import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';
import { FormEventHandler } from 'react';

interface Category {
    id: number;
    name: string;
}

interface Props {
    category: Category;
}

export default function CategoryEdit({ category }: Props) {
    const { data, setData, put, processing, errors } = useForm({
        name: category.name || '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        put(route('categories.update', category.id));
    };

    return (
        <AppLayout>
            <Head title="Edit Kategori" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 max-w-2xl mx-auto w-full">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold tracking-tight">Edit Kategori</h1>
                    <Button variant="outline" asChild>
                        <Link href={route('categories.index')}>Kembali</Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Form Edit Kategori</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={submit} className="space-y-4">
                            <div>
                                <Label htmlFor="name">Nama Kategori</Label>
                                <Input
                                    id="name"
                                    type="text"
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    placeholder="Masukkan nama kategori..."
                                    className="mt-1 block w-full"
                                />
                                <InputError message={errors.name} className="mt-2" />
                            </div>
                            <div className="flex justify-end gap-2">
                                <Button type="submit" disabled={processing}>
                                    Perbarui Kategori
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}