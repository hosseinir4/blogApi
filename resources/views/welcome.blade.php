<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog SPA</title>
    <link rel="stylesheet" href="css/app.css">
</head>
<body>
<div class="app">
    <!-- Header -->
    <header class="header">
        <div class="container">
            <h1>📝 Blog Management System</h1>
            <p>Single Page Application with Laravel API</p>
        </div>
    </header>

    <!-- Main Content -->
    <main class="main">
        <div class="container">
            <!-- Create/Edit Form -->
            <div class="card form-card">
                <div class="card-header">
                    <h2 id="formTitle">Create New Blog Post</h2>
                </div>
                <div class="card-body">
                    <form id="blogForm">
                        <input type="hidden" id="blogId" name="id">

                        <div class="form-group">
                            <label for="title">Title *</label>
                            <input type="text" id="title" name="title" required>
                        </div>

                        <div class="form-group">
                            <label for="status">Status *</label>
                            <select id="status" name="status" required>
                                <option value="">Select Status</option>
                                <option value="wait">Wait</option>
                                <option value="confirm">Confirm</option>
                                <option value="reject">Reject</option>
                            </select>
                        </div>

                        <div class="form-group">
                            <label for="description">Description *</label>
                            <textarea id="description" name="description" rows="5" required></textarea>
                        </div>

                        <div class="form-actions">
                            <button type="submit" class="btn btn-primary" id="submitBtn">
                                Create Blog
                            </button>
                            <button type="button" class="btn btn-secondary" id="cancelBtn" style="display:none;">
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Blog List -->
            <div class="card list-card">
                <div class="card-header">
                    <h2>All Blog Posts</h2>
                    <div class="search-box">
                        <input type="text" id="searchInput" placeholder="🔍 Search by title...">
                    </div>
                </div>
                <div class="card-body">
                    <div id="loadingIndicator" class="loading" style="display:none;">
                        Loading...
                    </div>
                    <div id="blogList" class="blog-list"></div>
                    <div id="noResults" class="no-results" style="display:none;">
                        No blog posts found.
                    </div>
                </div>
            </div>
        </div>
    </main>

    <!-- Toast Notification -->
    <div id="toast" class="toast"></div>
</div>

<script src="js/app.js"></script>
</body>
</html>
