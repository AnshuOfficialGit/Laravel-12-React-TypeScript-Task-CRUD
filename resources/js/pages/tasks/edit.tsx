import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import axios from 'axios';
import toast from 'react-hot-toast';
import { router } from '@inertiajs/react';
const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Task',
        href: '/tasks',
    },
    {
        title: 'Edit',
        href: '/edit/task',
    },
];

// Props passed from Inertia
type Props = {
    task: {
        id: number;
        title: string;
        description: string;
    };
};

export default function EditTask({ task }: Props) {
    const formik = useFormik({
        initialValues: {
            title: task?.title || '',
            description: task?.description || '',
        },
        validationSchema: Yup.object({
            title: Yup.string().required('Title is required'),
            description: Yup.string().required('Description is required'),
        }),
        onSubmit: async (values, { setSubmitting, setErrors }) => {
            try {
                console.log('Form values:', values);
                await axios.post(`/tasks/update/${task.id}`, values);
              toast.success('Task created successfully');
                setTimeout(() => {
                    router.visit('/tasks');
                }, 800);
            } catch (error: any) {
                if (error.response && error.response.status === 422) {
                    setErrors(error.response.data.errors);
                } else {
                    toast.error('Something went wrong. Please try again.');
                }
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Edit Task" />
            <div className="mx-auto flex w-full max-w-4xl flex-col gap-4 rounded-xl p-4">
                <h1 className="text-2xl font-semibold">Edit Task</h1>
                <form onSubmit={formik.handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium">Title</label>
                        <input
                            type="text"
                            name="title"
                            className="w-full rounded-md border border-gray-300 p-2 focus:ring focus:ring-blue-200 focus:outline-none"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.title && formik.errors.title && (
                            <p className="text-sm text-red-500">{formik.errors.title}</p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium">Description</label>
                        <textarea
                            name="description"
                            className="h-28 w-full resize-none rounded-md border border-gray-300 p-2 focus:ring focus:ring-blue-200 focus:outline-none"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.description && formik.errors.description && (
                            <p className="text-sm text-red-500">{formik.errors.description}</p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={formik.isSubmitting}
                        className="rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        {formik.isSubmitting ? 'Updating...' : 'Update Task'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
