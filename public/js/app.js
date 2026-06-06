// API Configuration
const API_BASE_URL = '/api/blog';
// If your API is on a different port, use: http://localhost:8000/api/blog

// Global state
let currentEditId = null;
let allBlogs = [];

// DOM Elements
const blogForm = document.getElementById('blogForm');
const blogList = document.getElementById('blogList');
const loadingIndicator = document.getElementById('loadingIndicator');
const noResults = document.getElementById('noResults');
const searchInput = document.getElementById('searchInput');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');

// Helper Functions
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function getStatusClass(status) {
    switch(status.toLowerCase()) {
        case 'confirm': return 'status-confirm';
        case 'reject': return 'status-reject';
        case 'wait': return 'status-wait';
        default: return '';
    }
}

// API Calls
async function fetchBlogs() {
    try {
        loadingIndicator.style.display = 'block';
        blogList.style.display = 'none';
        noResults.style.display = 'none';

        const response = await fetch(API_BASE_URL);
        const result = await response.json();

        if (result.success && result.data) {
            allBlogs = result.data;
            renderBlogs(allBlogs);
        } else {
            throw new Error('Failed to fetch blogs');
        }
    } catch (error) {
        console.error('Error fetching blogs:', error);
        showToast('Failed to load blogs', 'error');
        blogList.innerHTML = '<div class="no-results">Error loading blogs. Please refresh the page.</div>';
    } finally {
        loadingIndicator.style.display = 'none';
        blogList.style.display = 'block';
    }
}

async function createBlog(blogData) {
    try {
        const response = await fetch(API_BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': getCsrfToken()
            },
            body: JSON.stringify(blogData)
        });

        const result = await response.json();

        if (result.success) {
            showToast(result.message || 'Blog created successfully');
            resetForm();
            await fetchBlogs();
            return true;
        } else {
            throw new Error(result.message || 'Failed to create blog');
        }
    } catch (error) {
        console.error('Error creating blog:', error);
        showToast(error.message, 'error');
        return false;
    }
}

async function updateBlog(id, blogData) {
    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'X-CSRF-TOKEN': getCsrfToken()
            },
            body: JSON.stringify(blogData)
        });

        const result = await response.json();

        if (result.success) {
            showToast(result.message || 'Blog updated successfully');
            resetForm();
            await fetchBlogs();
            return true;
        } else {
            throw new Error(result.message || 'Failed to update blog');
        }
    } catch (error) {
        console.error('Error updating blog:', error);
        showToast(error.message, 'error');
        return false;
    }
}

async function deleteBlog(id) {
    if (!confirm('Are you sure you want to delete this blog post?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/${id}`, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'X-CSRF-TOKEN': getCsrfToken()
            }
        });

        const result = await response.json();

        if (result.success) {
            showToast(result.message || 'Blog deleted successfully');
            await fetchBlogs();
            if (currentEditId === id) {
                resetForm();
            }
        } else {
            throw new Error(result.message || 'Failed to delete blog');
        }
    } catch (error) {
        console.error('Error deleting blog:', error);
        showToast(error.message, 'error');
    }
}

function getCsrfToken() {
    // Try to get CSRF token from meta tag
    const tokenMeta = document.querySelector('meta[name="csrf-token"]');
    if (tokenMeta) {
        return tokenMeta.getAttribute('content');
    }

    // For development without CSRF protection (not recommended for production)
    console.warn('CSRF token not found. Make sure to include meta tag or configure API without CSRF.');
    return '';
}

// Render Functions
function renderBlogs(blogs) {
    if (!blogs || blogs.length === 0) {
        blogList.style.display = 'none';
        noResults.style.display = 'block';
        return;
    }

    blogList.style.display = 'block';
    noResults.style.display = 'none';

    blogList.innerHTML = blogs.map(blog => `
        <div class="blog-item" data-id="${blog.id}">
            <div class="blog-header">
                <div class="blog-title">${escapeHtml(blog.title)}</div>
                <div class="blog-status ${getStatusClass(blog.status)}">${blog.status.toUpperCase()}</div>
            </div>
            <div class="blog-description">${escapeHtml(blog.description)}</div>
            <div class="blog-meta">
                <div class="blog-date">
                    📅 Created: ${formatDate(blog.created_at)}
                    ${blog.updated_at !== blog.created_at ? `<br>✏️ Updated: ${formatDate(blog.updated_at)}` : ''}
                </div>
                <div class="blog-actions">
                    <button class="btn btn-edit" onclick="editBlog(${blog.id})">Edit</button>
                    <button class="btn btn-danger" onclick="deleteBlog(${blog.id})">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Form Functions
function resetForm() {
    blogForm.reset();
    currentEditId = null;
    formTitle.textContent = 'Create New Blog Post';
    submitBtn.textContent = 'Create Blog';
    cancelBtn.style.display = 'none';
    document.getElementById('blogId').value = '';
}

function editBlog(id) {
    const blog = allBlogs.find(b => b.id === id);
    if (!blog) return;

    currentEditId = id;
    formTitle.textContent = 'Edit Blog Post';
    submitBtn.textContent = 'Update Blog';
    cancelBtn.style.display = 'inline-block';

    document.getElementById('blogId').value = blog.id;
    document.getElementById('title').value = blog.title;
    document.getElementById('status').value = blog.status;
    document.getElementById('description').value = blog.description;

    // Scroll to form
    document.querySelector('.form-card').scrollIntoView({ behavior: 'smooth' });
}

// Form Submit Handler
blogForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = {
        title: document.getElementById('title').value.trim(),
        status: document.getElementById('status').value,
        description: document.getElementById('description').value.trim()
    };

    // Validation
    if (!formData.title || !formData.status || !formData.description) {
        showToast('Please fill in all fields', 'error');
        return;
    }

    // Disable submit button
    submitBtn.disabled = true;
    submitBtn.textContent = currentEditId ? 'Updating...' : 'Creating...';

    let success;
    if (currentEditId) {
        success = await updateBlog(currentEditId, formData);
    } else {
        success = await createBlog(formData);
    }

    // Re-enable submit button
    submitBtn.disabled = false;
    submitBtn.textContent = currentEditId ? 'Update Blog' : 'Create Blog';

    if (!success && currentEditId) {
        // If update failed, don't reset
        return;
    }
});

// Cancel Button Handler
cancelBtn.addEventListener('click', resetForm);

// Search Handler
let searchTimeout;
searchInput.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredBlogs = allBlogs.filter(blog =>
            blog.title.toLowerCase().includes(searchTerm) ||
            blog.description.toLowerCase().includes(searchTerm)
        );
        renderBlogs(filteredBlogs);
    }, 300);
});

// Initialize App
async function init() {
    await fetchBlogs();

    // Add CSRF token meta tag if not exists (for Laravel)
    if (!document.querySelector('meta[name="csrf-token"]')) {
        const meta = document.createElement('meta');
        meta.name = 'csrf-token';
        meta.content = await fetchCsrfToken();
        document.head.appendChild(meta);
    }
}

async function fetchCsrfToken() {
    try {
        const response = await fetch('/sanctum/csrf-cookie');
        // For Laravel Sanctum
        return '';
    } catch (error) {
        return '';
    }
}

// Make functions global for onclick handlers
window.editBlog = editBlog;
window.deleteBlog = deleteBlog;
window.resetForm = resetForm;

// Start the app
init();
