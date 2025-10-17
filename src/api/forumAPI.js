import axios from 'axios';

const api = axios.create({
    baseURL: 'http://hyeumine.com/',
    headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
    }
});

const forumAPI = {
    getPosts: async (page = 1) => {
        try {
            const response = await api.get(`forumGetPosts.php?page=${page}`);
            return Array.isArray(response.data) ? response.data : [];
        } catch (error) {
            console.error("Get posts error:", error);
            return [];
        }
    },
    register: async (username, password) => {
        try {
            const body = new URLSearchParams({ username, password });
            const response = await api.post('forumCreateUser.php', body);
            return response.data;
        } catch (error) {
            console.error("Register error:", error);
            return null;
        }
    },

    login: async (username, password) => {
        try {
            const body = new URLSearchParams({ username, password });
            const response = await api.post('forumLogin.php', body);

            if (response.data && response.data.success === true) {
                return response.data.user;
            } else {
                console.log("Login failed. Server response:", response.data);
                return null;
            }
        } catch (error) {
            console.error("Login network/request error:", error);
            return null;
        }
    },

    createPost: async (id, post) => {
        try {
            const body = new URLSearchParams({ id, post });
            const response = await api.post('forumNewPost.php', body);
            return response.data;
        } catch (error) {
            console.error("Create post error:", error);
            return null;
        }
    },
    deletePost: async (id) => {
        try {
            const response = await api.get(`forumDeletePost.php?id=${id}`);
            return response.data;
        } catch (error) {
            console.error("Delete post error:", error);
            return null;
        }
    },
    replyToPost: async (user_id, post_id, reply) => {
        try {
            const body = new URLSearchParams({ user_id, post_id, reply });
            const response = await api.post('forumReplyPost.php', body);
            return response.data;
        } catch (error) {
            console.error("Reply to post error:", error);
            return null;
        }
    },
    deleteReply: async (id) => {
        try {
            const response = await api.get(`forumDeleteReply.php?id=${id}`);
            return response.data;
        } catch (error) {
            console.error("Delete reply error:", error);
            return null;
        }
    }
};

export default forumAPI;