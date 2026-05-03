'use client';

import api from '@/lib/API';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import  axios  from "axios";

type Post = {
    id: number;
    title: string;
    content: string;
    author: string;
    createdAt?: string;
}

export default function ProductsPage() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [author, setAuthor] = useState('');

    const fetchPosts = async () => {
        const res = await api.get('/api/posts');
        setPosts(res.data);
    };

    useEffect(() => {
        const loadPosts = async () => {
            const res = await api.get('/api/posts');
            setPosts(res.data);
        }
        loadPosts();
    }, []);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            await toast.promise(
                api.post('/api/posts', { title, content, author }),
                {
                    loading: 'Đang đăng bài...',
                    success: 'Đăng bài thành công!',
                    error: 'Đăng bài thất bại!'
                }
            )
            setTitle('');
            setContent('');
            setAuthor('');
            fetchPosts();
        } catch (err: unknown) {            
            if (axios.isAxiosError(err)) {
                toast.error(err.response?.data?.error || 'Đăng bài thất bại!');
            }
        }
    }

    const handleDelete = async (id: number) => {
        if (!confirm('Bạn có chắc muốn xóa bài viết này?')) return;

        try {
            await api.delete(`/api/posts/${id}`);
            setPosts(prev => prev.filter(p => p.id !== id));
            toast.success('Đã xoá bài viết', { icon: '🗑️' })
        } catch (err) {
             if (axios.isAxiosError(err)) {
                toast.error('Xoá thất bại, thử lại!');
            }
            fetchPosts();
        }
    }

    return (
        <div className='max-w-2xl mx-auto p-6 bg-white'>
            <h1 className='text-2xl font-bold mb-6'>Quản lý bài viết</h1>
            <form onSubmit={handleSubmit} className='mb-8 space-y-3 border p-4 rounded'>
                <input value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder='Tiêu đề' 
                className='w-full border p-2 rounded'
                required/>
                <textarea value={content}
                onChange={e => setContent(e.target.value)}
                placeholder='Nội dung'
                className='w-full border p-2 rounded h-24'
                required
                />
                <input value={author} 
                onChange={e => setAuthor(e.target.value)}
                placeholder='Tác giả'
                className='w-full border p-2 rounded'
                required
                />
                <button type='submit' className='bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600'>
                    Đăng bài
                </button>
            </form>

            {posts.map(p => (
                <div key={p.id} className='flex justify-between items-center p-3 border rounded mb-2'>
                    <div>
                        <h3 className='font-bold'>{p.title}</h3>
                        <p className='text-sm text-gray-600'>{p.author} · {p.content}</p>
                    </div>
                    <button 
                        onClick={() => handleDelete(p.id)}
                        className='text-red-500 hover:text-red-700 text-sm font-medium'
                    >
                        Xóa
                    </button>
                </div>
            ))}
        </div>
    );
}