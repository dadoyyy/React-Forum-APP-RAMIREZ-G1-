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
        <div className="p-4 sm:p-6 bg-gray-50 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-4xl font-bold text-gray-800">Forum Feed</h1>
                    <div className="text-right">
                        <p className="font-semibold text-gray-700">Welcome, @{user.username}</p>
                        <button onClick={onLogout} className="text-sm text-red-500 hover:underline">Logout</button>
                    </div>
                </div>

                <div className="mb-6 bg-white p-4 shadow-md rounded-lg">
                    <textarea
                        className="border w-full p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                        rows="3"
                        placeholder="What's on your mind?"
                        value={newPost}
                        onChange={(e) => setNewPost(e.target.value)}
                    />
                    <button
                        onClick={handlePost}
                        disabled={isPosting || !newPost.trim()}
                        className="bg-blue-600 text-white px-5 py-2 mt-2 rounded-lg hover:bg-blue-700 transition-colors disabled:bg-blue-300"
                    >
                        {isPosting ? 'Posting...' : 'Post'}
                    </button>
                </div>
                
                {isLoading ? <Spinner /> : (
                    <div className="space-y-4">
                        {posts.length > 0 ? posts.map((post) => (
                            <div key={post.id} className="bg-white p-5 shadow-md rounded-lg">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="font-bold text-lg text-blue-700">@{post.user}</p>
                                        <p className="text-gray-800 mt-2 text-lg whitespace-pre-wrap">{post.post}</p>
                                    </div>
                                    {user.id === post.uid && (
                                        <button onClick={() => handleDeletePost(post.id)} className="text-red-500 hover:text-red-700 text-sm">Delete</button>
                                    )}
                                </div>

                                <div className="mt-4 pt-4 border-t border-gray-200">
                                    <h3 className="text-sm font-semibold text-gray-600 mb-2">Replies</h3>
                                    {/* FIX #1: The array is named 'reply' */}
                                    {post.reply && post.reply.length > 0 ? (
                                        <div className="space-y-3">
                                            {post.reply.map(reply => (
                                                <div key={reply.id} className="ml-5 p-3 bg-gray-50 rounded-md border-l-2 border-gray-300">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="font-semibold text-sm text-gray-800">@{reply.user}</p>
                                                            {/* The reply text is in a field also named 'reply' */}
                                                            <p className="text-gray-700">{reply.reply}</p>
                                                        </div>
                                                        {/* FIX #2: The user ID in a reply is 'uid' */}
                                                        {user.id === reply.uid && (
                                                            <button onClick={() => handleDeleteReply(reply.id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                                                        )}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <p className="text-xs text-gray-500 ml-5">No replies yet.</p>
                                    )}
                                    
                                    <div className="mt-4 ml-5">
                                        {replyingToPostId === post.id ? (
                                            <div>
                                                <textarea
                                                    className="border w-full p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition"
                                                    rows="2"
                                                    placeholder={`Replying to @${post.user}...`}
                                                    value={replyContent}
                                                    onChange={(e) => setReplyContent(e.target.value)}
                                                />
                                                <div className="flex justify-end gap-2 mt-2">
                                                    <button onClick={() => setReplyingToPostId(null)} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 text-sm">Cancel</button>
                                                    <button onClick={() => handleReplySubmit(post.id)} className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 text-sm disabled:bg-green-300" disabled={!replyContent.trim()}>Submit</button>
                                                </div>
                                            </div>
                                        ) : (
                                            <button onClick={() => { setReplyingToPostId(post.id); setReplyContent(''); }} className="text-sm text-blue-600 hover:underline">
                                                Add a reply...
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )) : <p className="text-center text-gray-500">No posts found on this page.</p>}
                    </div>
                )}
                
                <div className="flex justify-between items-center mt-8">
                    {/* ... (Pagination is unchanged) ... */}
                </div>
            </div>
        </div>
    );
}