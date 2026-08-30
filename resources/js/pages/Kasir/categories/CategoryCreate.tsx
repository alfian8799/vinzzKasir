import AppLayout from '@/layouts/app-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import InputError from '@/components/input-error';
import { FormEventHandler } from 'react';

export default function CategoryCreate() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post('/kasir/categories');
    };

    return (
        <AppLayout>
            <Head title="Tambah Kategori" />
            <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4 max-w-2xl mx-auto w-full">
                <div className="flex justify-between items-center">
                    <h1 className="text-2xl font-bold tracking-tight">Tambah Kategori Baru</h1>
                    <Button variant="outline" asChild>
                        <Link href="/kasir/categories">Kembali</Link>
                    </Button>
                </div>
                <Card>
                    <CardHeader>
                        <CardTitle>Form Kategori</CardTitle>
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
                                    Simpan Kategori
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}