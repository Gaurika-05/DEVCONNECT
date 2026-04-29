// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

// Handle Auth Forms
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const alertBox = document.getElementById('alert');

const showAlert = (message, type = 'error') => {
    alertBox.textContent = message;
    alertBox.className = `alert alert-${type}`;
    setTimeout(() => {
        alertBox.className = 'alert-hidden';
    }, 5000);
};

if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (data.success) {
                window.location.href = '/dashboard';
            } else {
                showAlert(data.error || 'Login failed');
            }
        } catch (err) {
            showAlert('Something went wrong. Please try again.');
        }
    });
}

if (registerForm) {
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = e.target.name.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });
            const data = await res.json();

            if (data.success) {
                window.location.href = '/dashboard';
            } else {
                showAlert(data.error || 'Registration failed');
            }
        } catch (err) {
            showAlert('Something went wrong. Please try again.');
        }
    });
}

// Handle Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            const res = await fetch('/api/auth/logout');
            const data = await res.json();
            if (data.success) {
                window.location.href = '/login';
            }
        } catch (err) {
            console.error('Logout failed');
        }
    });
}

// Post Form Handling (Create/Edit)
const postForm = document.getElementById('post-form');
if (postForm) {
    postForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = e.target.title.value;
        const content = e.target.content.value;
        const postId = e.target.dataset.id;
        const method = postId ? 'PUT' : 'POST';
        const url = postId ? `/api/posts/${postId}` : '/api/posts';

        try {
            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ title, content })
            });
            const data = await res.json();

            if (data.success) {
                window.location.href = '/dashboard';
            } else {
                showAlert(data.error || 'Operation failed');
            }
        } catch (err) {
            showAlert('Something went wrong.');
        }
    });
}

// Delete Post
const deletePostBtns = document.querySelectorAll('.delete-post-btn');
deletePostBtns.forEach(btn => {
    btn.addEventListener('click', async (e) => {
        if (confirm('Are you sure you want to delete this post?')) {
            const id = e.target.dataset.id;
            try {
                const res = await fetch(`/api/posts/${id}`, { method: 'DELETE' });
                const data = await res.json();
                if (data.success) {
                    window.location.reload();
                }
            } catch (err) {
                console.error('Delete failed');
            }
        }
    });
});

// Like Post
const likeBtn = document.getElementById('like-btn');
if (likeBtn) {
    likeBtn.addEventListener('click', async () => {
        const id = likeBtn.dataset.id;
        try {
            const res = await fetch(`/api/posts/${id}/like`, { method: 'PUT' });
            const data = await res.json();
            if (data.success) {
                const countSpan = document.getElementById('like-count');
                const icon = likeBtn.querySelector('i');
                countSpan.textContent = data.data.length;
                
                // Toggle heart icon (this is a bit simplified, ideally we'd know if user liked it)
                icon.classList.toggle('fas');
                icon.classList.toggle('far');
            } else if (res.status === 401) {
                window.location.href = '/login';
            }
        } catch (err) {
            console.error('Like failed');
        }
    });
}

// Comment Form
const commentForm = document.getElementById('comment-form');
if (commentForm) {
    commentForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const content = e.target.content.value;
        const id = commentForm.dataset.id;

        try {
            const res = await fetch(`/api/posts/${id}/comments`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ content })
            });
            const data = await res.json();
            if (data.success) {
                window.location.reload();
            }
        } catch (err) {
            console.error('Comment failed');
        }
    });
}
