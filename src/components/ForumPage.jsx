import { useState, useEffect, useCallback } from 'react';
import forumAPI from '../api/forumAPI';
import Spinner from './Spinner';

export default function ForumPage({ user, onLogout }) {
    const [posts, setPosts] = useState([]);
    const [newPost, setNewPost] = useState('');
    const [page, setPage] = useState(1);
    const [isLoading, setIsLoading] = useState(true);
    const [isPosting, setIsPosting] = useState(false);
    const [replyingToPostId, setReplyingToPostId] = useState(null);
    const [replyContent, setReplyContent] = useState('');

    const loadPosts = useCallback(async () => {
        setIsLoading(true);
        const data = await forumAPI.getPosts(page);
        setIsLoading(false);
        setPosts(data);
    }, [page]);

    useEffect(() => {
        loadPosts();
    }, [loadPosts]);

    const handlePost = async () => {
        if (!newPost.trim() || !user?.id) return;
        setIsPosting(true);
        const result = await forumAPI.createPost(user.id, newPost);
        setIsPosting(false);
        if (result && result.success) {
            setNewPost('');
            if (page !== 1) {
                setPage(1);
            } else {
                loadPosts();
            }
        } else {
            alert("Failed to create post.");
        }
    };

    const handleDeletePost = async (postId) => {
        if (window.confirm("Are you sure you want to delete this post?")) {
            const result = await forumAPI.deletePost(postId);
            if (result && result.success) {
                loadPosts();
            } else {
                alert("Failed to delete post.");
            }
        }
    };
    
    const handleDeleteReply = async (replyId) => {
        if (window.confirm("Are you sure you want to delete this reply?")) {
            const result = await forumAPI.deleteReply(replyId);
            if (result && result.success) {
                loadPosts();
            } else {
                alert("Failed to delete reply.");
            }
        }
    };

    const handleReplySubmit = async (postId) => {
        if (!replyContent.trim()) return;
        const result = await forumAPI.replyToPost(user.id, postId, replyContent.trim());
        if (result && result.success) {
            setReplyingToPostId(null);
            setReplyContent('');
            loadPosts(); 
        } else {
            alert("Failed to post reply.");
        }
    };

    return (
        <div className="bg-slate-50 min-h-screen">
            <div className="max-w-3xl mx-auto p-4 sm:p-6">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-4xl font-bold text-slate-800">Forum Feed</h1>
                    <div className="text-right">
                        <p className="font-semibold text-slate-700">Welcome, <span className="text-indigo-600">@{user.username}</span></p>
                        <button onClick={onLogout} className="text-sm text-slate-500 hover:text-red-600 hover:underline transition-colors">Logout</button>
                    </div>
                </header>

                <div className="mb-8 bg-white p-5 shadow-lg rounded-xl">
                    <h2 className="font-bold text-slate-700 mb-2">Create a new post</h2>
                    <textarea
                        className="border border-slate-200 w-full p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                        rows="3"
                        placeholder={`What's on your mind, @${user.username}?`}
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                    />
                    <div className="text-right">
                        <button
                            onClick={handlePost}
                            disabled={isPosting || !newPost.trim()}
                            className="bg-indigo-600 text-white px-5 py-2 mt-3 rounded-lg hover:bg-indigo-700 transition-all transform hover:scale-105 disabled:opacity-50 disabled:scale-100"
                        >
                            {isPosting ? 'Posting...' : 'Post'}
                        </button>
                    </div>
                </div>
                
                {isLoading ? <Spinner /> : (
                    <div className="space-y-6">
                        {posts.length > 0 ? posts.map((post) => (
                            <article key={post.id} className="bg-white p-6 shadow-lg rounded-xl transition-all hover:shadow-xl hover:-translate-y-1">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-lg text-indigo-700">@{post.user}</p>
                                        <p className="text-slate-800 mt-2 text-lg leading-relaxed whitespace-pre-wrap">{post.post}</p>
                                    </div>
                                    {user.id === post.uid && (
                                        <button onClick={() => handleDeletePost(post.id)} className="text-slate-400 hover:text-red-600 text-sm font-semibold transition-colors">Delete</button>
                                    )}
                                </div>

                                <div className="mt-4 pt-4 border-t border-slate-200">
                                    <h3 className="text-sm font-bold text-slate-600 mb-3">Replies</h3>
                                    {post.reply && post.reply.length > 0 ? (
                                        <div className="space-y-4">
                                            {post.reply.map(reply => (
                                                <div key={reply.id} className="ml-4 pl-4 border-l-2 border-slate-200">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="font-semibold text-sm text-slate-800">@{reply.user}</p>
                                                            <p className="text-slate-600">{reply.reply}</p>
                                                        </div>
                                                        {user.id === reply.uid && (
                                                            <button onClick={() => handleDeleteReply(reply.id)} className="text-slate-400 hover:text-red-600 text-xs font-semibold transition-colors">Delete</button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-slate-500 ml-4">No replies yet.</p>
                                    )}
                                    
                                    <div className="mt-4 ml-4">
                                        {replyingToPostId === post.id ? (
                                            <div>
                                                <textarea
                                                    className="border border-slate-200 w-full p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
                                                    rows="2"
                                                    placeholder={`Replying to @${post.user}...`}
                                                    value={replyContent}
                                                    onChange={(e) => setReplyContent(e.target.value)}
                                                />
                                                <div className="flex justify-end gap-2 mt-2">
                                                    <button onClick={() => setReplyingToPostId(null)} className="bg-slate-200 text-slate-700 px-3 py-1 rounded-md hover:bg-slate-300 text-sm font-semibold">Cancel</button>
                                                    <button onClick={() => handleReplySubmit(post.id)} className="bg-teal-600 text-white px-3 py-1 rounded-md hover:bg-teal-700 text-sm font-semibold disabled:opacity-50" disabled={!replyContent.trim()}>Submit</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button onClick={() => { setReplyingToPostId(post.id); setReplyContent(''); }} className="text-sm font-semibold text-indigo-600 hover:underline">
                                                Add a reply...
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </article>
                        )) : <p className="text-center text-slate-500 py-10">No posts found on this page.</p>}
                    </div>
                )}
                
                <footer className="flex justify-between items-center mt-10">
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        className="bg-white font-semibold text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed shadow-md transition-colors"
                    >
                        &larr; Previous
                    </button>
                    <span className="text-slate-600 font-semibold">Page {page}</span>
                    <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={posts.length === 0 && !isLoading}
                        className="bg-white font-semibold text-slate-700 px-4 py-2 rounded-lg hover:bg-slate-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed shadow-md transition-colors"
                    >
                        Next &rarr;
                    </button>
                </footer>
            </div>
        </div>
    );
}