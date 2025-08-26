import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem, TaskData } from '@/types';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useState, useRef } from 'react';

const breadcrumbs: BreadcrumbItem[] = [{ title: 'Task', href: '/tasks' }];

export default function Task() {
    const { tasks, filters } = usePage().props as {
        tasks: { data: TaskData[]; links: any[]; current_page: number; last_page: number };
        filters: { search?: string; sort_by?: string; sort_order?: string };
    };

    const [search, setSearch] = useState(filters.search || '');
    const searchTimeout = useRef<NodeJS.Timeout | null>(null);

    // Live Search with debounce
    const handleLiveSearch = (value: string) => {
        setSearch(value);

        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        searchTimeout.current = setTimeout(() => {
            router.get(
                '/tasks',
                { search: value, sort_by: filters.sort_by, sort_order: filters.sort_order },
                { preserveState: true, replace: true }
            );
        }, 300);
    };

    const handleSort = (column: string) => {
        let order = 'asc';
        if (filters.sort_by === column && filters.sort_order === 'asc') {
            order = 'desc';
        }
        router.get(
            '/tasks',
            { search, sort_by: column, sort_order: order },
            { preserveState: true }
        );
    };

    const renderSortIcon = (column: string) => {
        if (filters.sort_by !== column) return <span className="ml-1 text-gray-400">↕</span>;
        return filters.sort_order === 'asc'
            ? <span className="ml-1 text-blue-600">↑</span>
            : <span className="ml-1 text-blue-600">↓</span>;
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Task" />

            <div className="max-w-8xl flex w-full flex-col gap-2 rounded-xl p-3">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-semibold">Task List</h1>
                    <Link
                        href="/tasks/create"
                        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Create New Task
                    </Link>
                </div>

                {/* Live Search */}
                <div className="flex justify-end gap-2">
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => handleLiveSearch(e.target.value)}
                        placeholder="Search tasks..."
                        className="rounded border px-2 py-1 text-sm"
                    />
                </div>
            </div>

            {/* Table */}
            <div className="flex h-full flex-1 flex-col gap-2 overflow-x-auto rounded-xl p-3">
                <table className="min-w-full table-auto rounded-lg border border-gray-300">
                    <thead className="bg-gray-100 text-left text-sm">
                        <tr>
                            <th
                                className="cursor-pointer border-b p-2"
                                onClick={() => handleSort('id')}
                            >
                                ID {renderSortIcon('id')}
                            </th>
                            <th
                                className="cursor-pointer border-b p-2"
                                onClick={() => handleSort('title')}
                            >
                                Title {renderSortIcon('title')}
                            </th>
                            <th className="border-b p-2">Description</th>
                            <th className="border-b p-2">Action</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {tasks.data.length > 0 ? (
                            tasks.data.map((task, index) => (
                                <tr key={task.id} className="hover:bg-gray-50">
                                    <td className="border-b p-2">{index + 1}</td>
                                    <td className="border-b p-2">{task.title}</td>
                                    <td className="border-b p-2">{task.description}</td>
                                    <td className="border-b p-2">
                                        <Link href={`/tasks/edit/${task.id}`} className="text-blue-600 hover:underline">Edit</Link> |
                                        <Link href={`/tasks/details/${task.id}`} className="text-blue-600 hover:underline">View</Link> |
                                        <button
                                            onClick={() => {
                                                if (confirm('Are you sure you want to delete this task?')) {
                                                    router.delete(`/tasks/delete/${task.id}`);
                                                }
                                            }}
                                            className="text-red-600 hover:underline"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={4} className="p-4 text-center">No tasks found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>

                {/* Pagination */}
                <div className="mt-1 flex justify-end gap-1 text-sm">
                    {tasks.links.map((link, i) => (
                        <button
                            key={i}
                            onClick={() => link.url && router.get(link.url, {}, { preserveState: true })}
                            className={`rounded px-2 py-1 ${link.active ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    ))}
                </div>
            </div>
        </AppLayout>
    );
}
