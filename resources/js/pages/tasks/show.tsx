import { Head } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Task',
        href: '/tasks',
    },
    {
        title: 'Details',
        href: '#',
    },
];

type Props = {
    task: {
        id: number;
        title: string;
        description: string;
        created_at: string;
    };
};

export default function TaskView({ task }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={`View Task - ${task?.title}`} />

            <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 rounded-xl p-4">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Task Details</h1>
                    <span className="text-sm text-gray-500">Created: {new Date(task?.created_at).toLocaleDateString()}</span>
                </div>

                <div className="bg-white border border-gray-200 rounded-md shadow-sm p-4">
                    <div className="mb-4">
                        <h2 className="text-lg font-medium text-gray-700">Title</h2>
                        <p className="text-gray-900">{task?.title}</p>
                    </div>

                    <div>
                        <h2 className="text-lg font-medium text-gray-700">Description</h2>
                        <p className="text-gray-900 whitespace-pre-wrap">{task?.description}</p>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
