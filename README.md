<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Trending AI Tools Hub | Discover the Best AI Tools of 2025</title>
    <meta name="description" content="Explore 1000+ AI tools for Video, Image, Coding, Writing, Automation & more. Discover trending AI tools with reviews and recommendations.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root {
            --primary-color: #6366f1;
            --primary-dark: #4f46e5;
            --secondary-color: #8b5cf6;
            --accent-color: #10b981;
            --text-dark: #1f2937;
            --text-light: #6b7280;
            --bg-light: #f9fafb;
            --bg-white: #ffffff;
            --glass-bg: rgba(255, 255, 255, 0.85);
            --glass-border: rgba(255, 255, 255, 0.2);
            --card-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05);
            --card-shadow-hover: 0 20px 40px -10px rgba(99, 102, 241, 0.15);
            --transition: all 0.3s ease;
            --border-radius: 16px;
            --border-radius-sm: 10px;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Inter', sans-serif;
            color: var(--text-dark);
            background-color: var(--bg-light);
            line-height: 1.6;
            overflow-x: hidden;
        }

        h1, h2, h3, h4, h5 {
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            line-height: 1.2;
        }

        .container {
            width: 100%;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        section {
            padding: 80px 0;
        }

        /* Header Styles */
        header {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            background-color: var(--glass-bg);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-bottom: 1px solid var(--glass-border);
            z-index: 1000;
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
            transition: var(--transition);
        }

        .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 18px 0;
        }

        .logo {
            font-family: 'Poppins', sans-serif;
            font-size: 1.8rem;
            font-weight: 800;
            color: var(--primary-color);
            text-decoration: none;
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .logo i {
            color: var(--secondary-color);
        }

        nav ul {
            display: flex;
            list-style: none;
            gap: 30px;
        }

        nav a {
            text-decoration: none;
            color: var(--text-dark);
            font-weight: 500;
            font-size: 1rem;
            transition: var(--transition);
            position: relative;
        }

        nav a:hover {
            color: var(--primary-color);
        }

        nav a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background-color: var(--primary-color);
            transition: var(--transition);
        }

        nav a:hover::after {
            width: 100%;
        }

        .header-search {
            position: relative;
            width: 250px;
        }

        .header-search input {
            width: 100%;
            padding: 10px 15px 10px 40px;
            border-radius: 50px;
            border: 1px solid #e5e7eb;
            background-color: rgba(255, 255, 255, 0.7);
            font-family: 'Inter', sans-serif;
            font-size: 0.9rem;
            transition: var(--transition);
        }

        .header-search input:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .header-search i {
            position: absolute;
            left: 15px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-light);
        }

        .mobile-menu-btn {
            display: none;
            background: none;
            border: none;
            font-size: 1.5rem;
            color: var(--text-dark);
            cursor: pointer;
        }

        /* Hero Section */
        .hero {
            padding-top: 140px;
            padding-bottom: 100px;
            position: relative;
            overflow: hidden;
        }

        .hero-bg {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 30%, #10b981 100%);
            opacity: 0.1;
            z-index: -1;
        }

        .hero-bg::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at 30% 50%, rgba(99, 102, 241, 0.2) 0%, transparent 50%),
                        radial-gradient(circle at 70% 30%, rgba(139, 92, 246, 0.15) 0%, transparent 50%),
                        radial-gradient(circle at 40% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%);
        }

        .hero-content {
            max-width: 800px;
            margin: 0 auto;
            text-align: center;
        }

        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 20px;
            background: linear-gradient(90deg, #6366f1, #8b5cf6, #10b981);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            line-height: 1.1;
        }

        .hero p {
            font-size: 1.2rem;
            color: var(--text-light);
            margin-bottom: 40px;
            max-width: 600px;
            margin-left: auto;
            margin-right: auto;
        }

        .hero-buttons {
            display: flex;
            gap: 20px;
            justify-content: center;
        }

        .btn {
            display: inline-block;
            padding: 14px 32px;
            border-radius: 50px;
            font-weight: 600;
            text-decoration: none;
            transition: var(--transition);
            cursor: pointer;
            font-family: 'Inter', sans-serif;
            font-size: 1rem;
            border: none;
        }

        .btn-primary {
            background-color: var(--primary-color);
            color: white;
            box-shadow: 0 5px 15px rgba(99, 102, 241, 0.3);
        }

        .btn-primary:hover {
            background-color: var(--primary-dark);
            transform: translateY(-3px);
            box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
        }

        .btn-secondary {
            background-color: transparent;
            color: var(--primary-color);
            border: 2px solid var(--primary-color);
        }

        .btn-secondary:hover {
            background-color: rgba(99, 102, 241, 0.05);
            transform: translateY(-3px);
        }

        /* Search Section */
        .search-section {
            padding-top: 0;
            padding-bottom: 40px;
        }

        .search-container {
            background-color: var(--glass-bg);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border-radius: var(--border-radius);
            padding: 40px;
            box-shadow: var(--card-shadow);
            border: 1px solid var(--glass-border);
            max-width: 900px;
            margin: -60px auto 0;
            position: relative;
            z-index: 10;
        }

        .search-container h2 {
            text-align: center;
            margin-bottom: 25px;
            font-size: 1.8rem;
            color: var(--text-dark);
        }

        .main-search {
            position: relative;
            margin-bottom: 30px;
        }

        .main-search input {
            width: 100%;
            padding: 18px 25px 18px 55px;
            border-radius: 50px;
            border: 1px solid #e5e7eb;
            background-color: white;
            font-family: 'Inter', sans-serif;
            font-size: 1rem;
            transition: var(--transition);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
        }

        .main-search input:focus {
            outline: none;
            border-color: var(--primary-color);
            box-shadow: 0 5px 20px rgba(99, 102, 241, 0.15);
        }

        .main-search i {
            position: absolute;
            left: 25px;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-light);
            font-size: 1.2rem;
        }

        .search-autocomplete {
            position: absolute;
            top: 100%;
            left: 0;
            width: 100%;
            background-color: white;
            border-radius: var(--border-radius-sm);
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
            z-index: 100;
            display: none;
            overflow: hidden;
        }

        .autocomplete-item {
            padding: 15px 25px;
            cursor: pointer;
            border-bottom: 1px solid #f3f4f6;
            transition: var(--transition);
        }

        .autocomplete-item:hover {
            background-color: #f9fafb;
        }

        .autocomplete-item:last-child {
            border-bottom: none;
        }

        .category-filters {
            display: flex;
            flex-wrap: wrap;
            gap: 15px;
            justify-content: center;
        }

        .category-btn {
            padding: 10px 20px;
            border-radius: 50px;
            background-color: #f3f4f6;
            color: var(--text-dark);
            border: none;
            font-family: 'Inter', sans-serif;
            font-weight: 500;
            cursor: pointer;
            transition: var(--transition);
        }

        .category-btn:hover {
            background-color: #e5e7eb;
        }

        .category-btn.active {
            background-color: var(--primary-color);
            color: white;
        }

        /* AI Tools Section */
        .section-title {
            text-align: center;
            margin-bottom: 50px;
        }

        .section-title h2 {
            font-size: 2.5rem;
            margin-bottom: 15px;
            color: var(--text-dark);
        }

        .section-title p {
            color: var(--text-light);
            max-width: 600px;
            margin: 0 auto;
        }

        .alphabet-index {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 10px;
            margin-bottom: 40px;
        }

        .alphabet-letter {
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 50%;
            background-color: white;
            color: var(--text-dark);
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.05);
        }

        .alphabet-letter:hover {
            background-color: var(--primary-color);
            color: white;
            transform: translateY(-3px);
        }

        .alphabet-letter.active {
            background-color: var(--primary-color);
            color: white;
        }

        .tools-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
            gap: 30px;
            margin-bottom: 50px;
        }

        .tool-card {
            background-color: white;
            border-radius: var(--border-radius);
            padding: 25px;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            border: 1px solid #f3f4f6;
            position: relative;
            overflow: hidden;
        }

        .tool-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--card-shadow-hover);
        }

        .tool-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 5px;
            background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        }

        .tool-header {
            display: flex;
            align-items: center;
            margin-bottom: 20px;
        }

        .tool-icon {
            width: 50px;
            height: 50px;
            border-radius: 12px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
            color: white;
            font-size: 1.5rem;
        }

        .tool-title {
            font-size: 1.3rem;
            font-weight: 700;
            margin-bottom: 5px;
        }

        .tool-category {
            display: inline-block;
            padding: 5px 12px;
            background-color: #f0f9ff;
            color: #0369a1;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-bottom: 15px;
        }

        .tool-description {
            color: var(--text-light);
            margin-bottom: 20px;
            font-size: 0.95rem;
        }

        .tool-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 20px;
        }

        .tool-tag {
            padding: 5px 10px;
            background-color: #f3f4f6;
            border-radius: 50px;
            font-size: 0.8rem;
            color: var(--text-light);
        }

        .tool-btn {
            width: 100%;
            padding: 12px;
            background-color: var(--primary-color);
            color: white;
            border: none;
            border-radius: var(--border-radius-sm);
            font-weight: 600;
            cursor: pointer;
            transition: var(--transition);
        }

        .tool-btn:hover {
            background-color: var(--primary-dark);
        }

        /* Trending Tools */
        .trending-slider {
            position: relative;
            overflow: hidden;
            padding: 20px 0;
        }

        .trending-slider-container {
            display: flex;
            gap: 30px;
            overflow-x: auto;
            scroll-behavior: smooth;
            padding: 20px 10px;
            scrollbar-width: none;
        }

        .trending-slider-container::-webkit-scrollbar {
            display: none;
        }

        .trending-card {
            min-width: 280px;
            background-color: white;
            border-radius: var(--border-radius);
            padding: 25px;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            border: 1px solid #f3f4f6;
        }

        .trending-card:hover {
            transform: translateY(-5px);
            box-shadow: var(--card-shadow-hover);
        }

        .trending-badge {
            position: absolute;
            top: 15px;
            right: 15px;
            background-color: #fef3c7;
            color: #92400e;
            padding: 5px 12px;
            border-radius: 50px;
            font-size: 0.8rem;
            font-weight: 600;
        }

        .slider-btn {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background-color: white;
            border: none;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: var(--transition);
            z-index: 10;
        }

        .slider-btn:hover {
            background-color: var(--primary-color);
            color: white;
        }

        .slider-btn.prev {
            left: 0;
        }

        .slider-btn.next {
            right: 0;
        }

        /* Categories Section */
        .categories-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
            gap: 25px;
        }

        .category-card {
            background-color: white;
            border-radius: var(--border-radius);
            padding: 30px 20px;
            text-align: center;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
            cursor: pointer;
        }

        .category-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--card-shadow-hover);
        }

        .category-icon {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
            color: white;
            font-size: 1.8rem;
        }

        .category-card h3 {
            font-size: 1.3rem;
            margin-bottom: 10px;
        }

        .category-card p {
            color: var(--text-light);
            font-size: 0.9rem;
        }

        /* Blog Section */
        .blog-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
            gap: 30px;
        }

        .blog-card {
            background-color: white;
            border-radius: var(--border-radius);
            overflow: hidden;
            box-shadow: var(--card-shadow);
            transition: var(--transition);
        }

        .blog-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--card-shadow-hover);
        }

        .blog-image {
            height: 200px;
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            position: relative;
        }

        .blog-content {
            padding: 25px;
        }

        .blog-date {
            display: block;
            color: var(--text-light);
            font-size: 0.9rem;
            margin-bottom: 10px;
        }

        .blog-card h3 {
            font-size: 1.3rem;
            margin-bottom: 15px;
        }

        .blog-card p {
            color: var(--text-light);
            margin-bottom: 20px;
            font-size: 0.95rem;
        }

        .blog-link {
            color: var(--primary-color);
            text-decoration: none;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            transition: var(--transition);
        }

        .blog-link:hover {
            gap: 10px;
        }

        /* Footer */
        footer {
            background-color: var(--text-dark);
            color: white;
            padding: 70px 0 30px;
        }

        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 40px;
            margin-bottom: 50px;
        }

        .footer-column h3 {
            font-size: 1.3rem;
            margin-bottom: 20px;
            color: white;
        }

        .footer-column ul {
            list-style: none;
        }

        .footer-column ul li {
            margin-bottom: 12px;
        }

        .footer-column ul li a {
            color: #d1d5db;
            text-decoration: none;
            transition: var(--transition);
        }

        .footer-column ul li a:hover {
            color: white;
            padding-left: 5px;
        }

        .social-links {
            display: flex;
            gap: 15px;
            margin-top: 20px;
        }

        .social-links a {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #374151;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            text-decoration: none;
            transition: var(--transition);
        }

        .social-links a:hover {
            background-color: var(--primary-color);
            transform: translateY(-3px);
        }

        .copyright {
            text-align: center;
            padding-top: 30px;
            border-top: 1px solid #374151;
            color: #9ca3af;
            font-size: 0.9rem;
        }

        /* Responsive Styles */
        @media (max-width: 992px) {
            .hero h1 {
                font-size: 2.8rem;
            }
            
            .tools-grid {
                grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            }
            
            .search-container {
                padding: 30px;
                margin: -40px auto 0;
            }
        }

        @media (max-width: 768px) {
            .mobile-menu-btn {
                display: block;
            }
            
            nav {
                position: fixed;
                top: 70px;
                left: 0;
                width: 100%;
                background-color: var(--glass-bg);
                backdrop-filter: blur(10px);
                -webkit-backdrop-filter: blur(10px);
                padding: 20px;
                box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
                transform: translateY(-100%);
                opacity: 0;
                visibility: hidden;
                transition: var(--transition);
            }
            
            nav.active {
                transform: translateY(0);
                opacity: 1;
                visibility: visible;
            }
            
            nav ul {
                flex-direction: column;
                gap: 20px;
            }
            
            .header-search {
                display: none;
            }
            
            .hero h1 {
                font-size: 2.3rem;
            }
            
            .hero p {
                font-size: 1.1rem;
            }
            
            .hero-buttons {
                flex-direction: column;
                align-items: center;
            }
            
            .btn {
                width: 100%;
                max-width: 250px;
                text-align: center;
            }
            
            .category-filters {
                gap: 10px;
            }
            
            .category-btn {
                padding: 8px 15px;
                font-size: 0.9rem;
            }
            
            .slider-btn {
                display: none;
            }
            
            section {
                padding: 60px 0;
            }
        }

        @media (max-width: 576px) {
            .hero h1 {
                font-size: 2rem;
            }
            
            .section-title h2 {
                font-size: 2rem;
            }
            
            .search-container {
                padding: 25px 20px;
            }
            
            .alphabet-letter {
                width: 35px;
                height: 35px;
                font-size: 0.9rem;
            }
            
            .tools-grid {
                grid-template-columns: 1fr;
            }
            
            .categories-grid {
                grid-template-columns: 1fr 1fr;
                gap: 15px;
            }
            
            .blog-grid {
                grid-template-columns: 1fr;
            }
        }

        /* Animation Classes */
        .fade-in {
            animation: fadeIn 1s ease forwards;
        }

        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        .slide-up {
            animation: slideUp 0.8s ease forwards;
        }

        @keyframes slideUp {
            from { 
                opacity: 0;
                transform: translateY(30px);
            }
            to { 
                opacity: 1;
                transform: translateY(0);
            }
        }

        /* Tool visibility classes */
        .tool-hidden {
            display: none;
        }
    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="container header-container">
            <a href="#" class="logo">
                <i class="fas fa-brain"></i> AI Tools Hub
            </a>
            
            <button class="mobile-menu-btn" id="mobileMenuBtn">
                <i class="fas fa-bars"></i>
            </button>
            
            <nav id="mainNav">
                <ul>
                    <li><a href="#home">Home</a></li>
                    <li><a href="#categories">Categories</a></li>
                    <li><a href="#tools">Tools</a></li>
                    <li><a href="#blog">Blog</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
            
            <div class="header-search">
                <i class="fas fa-search"></i>
                <input type="text" id="headerSearch" placeholder="Search AI tools...">
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero" id="home">
        <div class="hero-bg"></div>
        <div class="container hero-content fade-in">
            <h1>Discover the Best Trending AI Tools of 2025</h1>
            <p>Explore 1000+ AI tools for Video, Image, Coding, Writing, Automation & more. Curated directory with reviews and recommendations.</p>
            <div class="hero-buttons">
                <a href="#tools" class="btn btn-primary">Browse Tools</a>
                <a href="#trending" class="btn btn-secondary">Trending Now</a>
            </div>
        </div>
    </section>

    <!-- Search Section -->
    <section class="search-section">
        <div class="container">
            <div class="search-container slide-up">
                <h2>Find the Perfect AI Tool</h2>
                <div class="main-search">
                    <i class="fas fa-search"></i>
                    <input type="text" id="mainSearch" placeholder="Search for AI tools by name, category, or feature...">
                    <div class="search-autocomplete" id="searchAutocomplete"></div>
                </div>
                
                <div class="category-filters">
                    <button class="category-btn active" data-category="all">All</button>
                    <button class="category-btn" data-category="chat">Chatbots</button>
                    <button class="category-btn" data-category="image">Image</button>
                    <button class="category-btn" data-category="video">Video</button>
                    <button class="category-btn" data-category="writing">Writing</button>
                    <button class="category-btn" data-category="coding">Coding</button>
                    <button class="category-btn" data-category="voice">Voice</button>
                    <button class="category-btn" data-category="automation">Automation</button>
                </div>
            </div>
        </div>
    </section>

    <!-- AI Tools Section -->
    <section id="tools">
        <div class="container">
            <div class="section-title">
                <h2>AI Tools Directory (A-Z)</h2>
                <p>Browse our curated collection of 50+ top AI tools across all categories</p>
            </div>
            
            <div class="alphabet-index" id="alphabetIndex">
                <!-- Alphabet letters will be generated by JavaScript -->
            </div>
            
            <div class="tools-grid" id="toolsGrid">
                <!-- AI Tools will be generated by JavaScript -->
            </div>
        </div>
    </section>

    <!-- Trending Tools Section -->
    <section id="trending" style="background-color: #f8fafc;">
        <div class="container">
            <div class="section-title">
                <h2>Trending AI Tools</h2>
                <p>Top 10 AI tools currently trending based on user engagement and reviews</p>
            </div>
            
            <div class="trending-slider">
                <button class="slider-btn prev" id="sliderPrev">
                    <i class="fas fa-chevron-left"></i>
                </button>
                
                <div class="trending-slider-container" id="trendingSlider">
                    <!-- Trending tools will be generated by JavaScript -->
                </div>
                
                <button class="slider-btn next" id="sliderNext">
                    <i class="fas fa-chevron-right"></i>
                </button>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section id="categories">
        <div class="container">
            <div class="section-title">
                <h2>AI Tool Categories</h2>
                <p>Explore AI tools by category to find exactly what you need</p>
            </div>
            
            <div class="categories-grid">
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-robot"></i>
                    </div>
                    <h3>Chatbots</h3>
                    <p>AI assistants and conversational AI</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-image"></i>
                    </div>
                    <h3>Image Generation</h3>
                    <p>Create and edit images with AI</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-video"></i>
                    </div>
                    <h3>Video Creation</h3>
                    <p>AI video generation and editing</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-keyboard"></i>
                    </div>
                    <h3>Writing Assistants</h3>
                    <p>AI writing and content creation</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-code"></i>
                    </div>
                    <h3>Coding Assistants</h3>
                    <p>AI tools for developers</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-volume-up"></i>
                    </div>
                    <h3>Voice & Audio</h3>
                    <p>Text-to-speech and voice cloning</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-cogs"></i>
                    </div>
                    <h3>Automation</h3>
                    <p>AI workflow automation tools</p>
                </div>
                
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-magic"></i>
                    </div>
                    <h3>Productivity</h3>
                    <p>AI tools to boost productivity</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Blog Section -->
    <section id="blog">
        <div class="container">
            <div class="section-title">
                <h2>Latest AI News & Articles</h2>
                <p>Stay updated with the latest trends and developments in AI</p>
            </div>
            
            <div class="blog-grid">
                <div class="blog-card slide-up">
                    <div class="blog-image"></div>
                    <div class="blog-content">
                        <span class="blog-date">May 15, 2025</span>
                        <h3>How AI is Transforming Content Creation in 2025</h3>
                        <p>Discover the latest AI tools and techniques that are revolutionizing how content is created across industries.</p>
                        <a href="#" class="blog-link">Read More <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
                
                <div class="blog-card slide-up">
                    <div class="blog-image"></div>
                    <div class="blog-content">
                        <span class="blog-date">May 10, 2025</span>
                        <h3>Top 10 AI Coding Assistants for Developers</h3>
                        <p>Compare the best AI coding assistants that can help you write better code faster and with fewer errors.</p>
                        <a href="#" class="blog-link">Read More <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
                
                <div class="blog-card slide-up">
                    <div class="blog-image"></div>
                    <div class="blog-content">
                        <span class="blog-date">May 5, 2025</span>
                        <h3>The Future of AI Video Generation: What's Next?</h3>
                        <p>Explore the cutting-edge developments in AI video generation and what we can expect in the coming years.</p>
                        <a href="#" class="blog-link">Read More <i class="fas fa-arrow-right"></i></a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer id="contact">
        <div class="container">
            <div class="footer-content">
                <div class="footer-column">
                    <h3>AI Tools Hub</h3>
                    <p>Your premier directory for discovering and evaluating the best AI tools across all categories.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-linkedin-in"></i></a>
                        <a href="#"><i class="fab fa-github"></i></a>
                        <a href="#"><i class="fab fa-discord"></i></a>
                    </div>
                </div>
                
                <div class="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#categories">Categories</a></li>
                        <li><a href="#tools">All Tools</a></li>
                        <li><a href="#trending">Trending</a></li>
                        <li><a href="#blog">Blog</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Categories</h3>
                    <ul>
                        <li><a href="#" data-category="chat">Chatbots</a></li>
                        <li><a href="#" data-category="image">Image Generation</a></li>
                        <li><a href="#" data-category="video">Video Creation</a></li>
                        <li><a href="#" data-category="writing">Writing Assistants</a></li>
                        <li><a href="#" data-category="coding">Coding Assistants</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Contact Us</h3>
                    <ul>
                        <li><i class="fas fa-envelope"></i> contact@aitoolshub.com</li>
                        <li><i class="fas fa-phone"></i> +1 (555) 123-4567</li>
                        <li><i class="fas fa-map-marker-alt"></i> San Francisco, CA</li>
                    </ul>
                </div>
            </div>
            
            <div class="copyright">
                <p>&copy; 2025 AI Tools Hub. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script>
        // AI Tools Data
        const aiTools = [
            { id: 1, name: "ChatGPT", category: "chat", description: "Advanced conversational AI by OpenAI", tags: ["AI Assistant", "Conversational"], icon: "fa-comment-dots" },
            { id: 2, name: "Gemini", category: "chat", description: "Google's advanced AI assistant", tags: ["Multimodal", "Google"], icon: "fa-gem" },
            { id: 3, name: "Claude AI", category: "chat", description: "Anthropic's helpful AI assistant", tags: ["Conversational", "Safe"], icon: "fa-robot" },
            { id: 4, name: "Midjourney", category: "image", description: "AI-powered image generation", tags: ["Art", "Creative"], icon: "fa-palette" },
            { id: 5, name: "DALL·E", category: "image", description: "OpenAI's image generation model", tags: ["Image Creation", "OpenAI"], icon: "fa-image" },
            { id: 6, name: "Stable Diffusion", category: "image", description: "Open-source image generation", tags: ["Open Source", "Customizable"], icon: "fa-cube" },
            { id: 7, name: "Runway ML", category: "video", description: "AI video editing and generation", tags: ["Video Editing", "Creative"], icon: "fa-film" },
            { id: 8, name: "Leonardo AI", category: "image", description: "AI art generation platform", tags: ["Art", "Design"], icon: "fa-paint-brush" },
            { id: 9, name: "Canva AI", category: "image", description: "AI-powered design tool", tags: ["Design", "Templates"], icon: "fa-object-group" },
            { id: 10, name: "Opus Clip", category: "video", description: "AI video clipping tool", tags: ["Short Videos", "Editing"], icon: "fa-scissors" },
            { id: 11, name: "Synthesia", category: "video", description: "AI video generation with avatars", tags: ["Avatars", "Corporate"], icon: "fa-user-tie" },
            { id: 12, name: "Veed.io", category: "video", description: "Online video editing with AI", tags: ["Online", "Editing"], icon: "fa-play-circle" },
            { id: 13, name: "InVideo AI", category: "video", description: "AI video creation platform", tags: ["Templates", "Easy"], icon: "fa-video" },
            { id: 14, name: "Descript", category: "video", description: "Video editing through text editing", tags: ["Text-based", "Podcasting"], icon: "fa-file-alt" },
            { id: 15, name: "ElevenLabs", category: "voice", description: "AI voice generation and cloning", tags: ["Voice Cloning", "Realistic"], icon: "fa-microphone" },
            { id: 16, name: "Murf AI", category: "voice", description: "Text-to-speech with emotions", tags: ["TTS", "Emotional"], icon: "fa-volume-up" },
            { id: 17, name: "Luma Labs", category: "image", description: "3D image generation with AI", tags: ["3D", "Immersive"], icon: "fa-cube" },
            { id: 18, name: "Pika Labs", category: "video", description: "Text-to-video generation", tags: ["Video Generation", "Text-to-Video"], icon: "fa-magic" },
            { id: 19, name: "Recraft AI", category: "image", description: "AI vector art generation", tags: ["Vector", "Design"], icon: "fa-draw-polygon" },
            { id: 20, name: "Ideogram AI", category: "image", description: "Text-to-image with typography", tags: ["Typography", "Text-in-Image"], icon: "fa-font" },
            { id: 21, name: "Copy.ai", category: "writing", description: "AI writing assistant for marketing", tags: ["Marketing", "Copywriting"], icon: "fa-pen-alt" },
            { id: 22, name: "Jasper AI", category: "writing", description: "AI content creation for businesses", tags: ["Business", "Content"], icon: "fa-file-signature" },
            { id: 23, name: "Writesonic", category: "writing", description: "AI writer for marketing content", tags: ["SEO", "Marketing"], icon: "fa-sonic" },
            { id: 24, name: "Rytr", category: "writing", description: "AI writing assistant", tags: ["Affordable", "Multi-language"], icon: "fa-keyboard" },
            { id: 25, name: "Notion AI", category: "writing", description: "AI-powered workspace", tags: ["Productivity", "Notes"], icon: "fa-sticky-note" },
            { id: 26, name: "Perplexity", category: "chat", description: "AI search engine and chatbot", tags: ["Research", "Citations"], icon: "fa-search" },
            { id: 27, name: "DeepSeek", category: "chat", description: "Advanced AI assistant", tags: ["Multimodal", "Free"], icon: "fa-brain" },
            { id: 28, name: "GitHub Copilot", category: "coding", description: "AI pair programmer", tags: ["Coding", "Developer"], icon: "fa-code" },
            { id: 29, name: "Tabnine", category: "coding", description: "AI code completion tool", tags: ["Code Completion", "Multi-language"], icon: "fa-laptop-code" },
            { id: 30, name: "Codeium", category: "coding", description: "Free AI-powered code completion", tags: ["Free", "Code Assistant"], icon: "fa-terminal" },
            { id: 31, name: "TTS Labs", category: "voice", description: "Text-to-speech API platform", tags: ["API", "TTS"], icon: "fa-waves" },
            { id: 32, name: "PlayHT", category: "voice", description: "AI voice generator", tags: ["Realistic", "Commercial"], icon: "fa-headphones" },
            { id: 33, name: "Revoice AI", category: "voice", description: "Voice cloning and dubbing", tags: ["Voice Cloning", "Dubbing"], icon: "fa-language" },
            { id: 34, name: "HuggingFace", category: "coding", description: "AI community and models", tags: ["Open Source", "Models"], icon: "fa-hands-helping" },
            { id: 35, name: "Mage AI", category: "image", description: "Free AI image generator", tags: ["Free", "No Signup"], icon: "fa-hat-wizard" },
            { id: 36, name: "Kapwing AI", category: "video", description: "Online video editor with AI", tags: ["Online", "Collaborative"], icon: "fa-cut" },
            { id: 37, name: "Clipchamp AI", category: "video", description: "Microsoft's video editor with AI", tags: ["Microsoft", "Easy"], icon: "fa-play" },
            { id: 38, name: "Kaiber AI", category: "video", description: "AI music video generator", tags: ["Music", "Animation"], icon: "fa-music" },
            { id: 39, name: "Wondershare Virbo", category: "video", description: "AI avatar video generator", tags: ["Avatars", "Marketing"], icon: "fa-user-circle" },
            { id: 40, name: "Remove.bg AI", category: "image", description: "AI background remover", tags: ["Background Removal", "Quick"], icon: "fa-times-circle" },
            { id: 41, name: "Icons8 AI", category: "image", description: "AI-generated icons and images", tags: ["Icons", "Design Assets"], icon: "fa-icons" },
            { id: 42, name: "StockImg AI", category: "image", description: "AI-generated stock images", tags: ["Stock Images", "Commercial"], icon: "fa-images" },
            { id: 43, name: "ChatPDF", category: "automation", description: "Chat with any PDF document", tags: ["PDF", "Document Analysis"], icon: "fa-file-pdf" },
            { id: 44, name: "Rewind AI", category: "automation", description: "AI-powered personal search", tags: ["Search", "Personal"], icon: "fa-rewind" },
            { id: 45, name: "Tome AI", category: "writing", description: "AI presentation generator", tags: ["Presentations", "Storytelling"], icon: "fa-tv" },
            { id: 46, name: "SlidesAI", category: "writing", description: "AI presentation slide creator", tags: ["Slides", "Google Slides"], icon: "fa-slideshare" },
            { id: 47, name: "Excel Formula Bot", category: "automation", description: "AI Excel formula generator", tags: ["Excel", "Formulas"], icon: "fa-table" },
            { id: 48, name: "Durable AI", category: "automation", description: "AI website builder", tags: ["Website Builder", "Quick"], icon: "fa-laptop" },
            { id: 49, name: "Bookmark AI", category: "automation", description: "AI website builder", tags: ["Website", "No-code"], icon: "fa-bookmark" },
            { id: 50, name: "Uizard AI", category: "design", description: "AI design and prototyping", tags: ["UI/UX", "Prototyping"], icon: "fa-pencil-ruler" },
            { id: 51, name: "Figma AI", category: "design", description: "AI features in Figma", tags: ["Design", "Collaboration"], icon: "fa-figma" }
        ];

        // Top 10 trending tools
        const trendingTools = [1, 4, 7, 15, 21, 28, 34, 40, 43, 48];

        // DOM Elements
        const toolsGrid = document.getElementById('toolsGrid');
        const trendingSlider = document.getElementById('trendingSlider');
        const alphabetIndex = document.getElementById('alphabetIndex');
        const categoryButtons = document.querySelectorAll('.category-btn');
        const mainSearch = document.getElementById('mainSearch');
        const searchAutocomplete = document.getElementById('searchAutocomplete');
        const headerSearch = document.getElementById('headerSearch');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const mainNav = document.getElementById('mainNav');
        const sliderPrev = document.getElementById('sliderPrev');
        const sliderNext = document.getElementById('sliderNext');

        // Initialize the website
        document.addEventListener('DOMContentLoaded', function() {
            generateAlphabetIndex();
            generateToolCards();
            generateTrendingCards();
            setupEventListeners();
            setupAnimations();
        });

        // Generate alphabet index
        function generateAlphabetIndex() {
            const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
            
            // Add "All" button
            const allButton = document.createElement('div');
            allButton.className = 'alphabet-letter active';
            allButton.textContent = 'All';
            allButton.dataset.letter = 'all';
            alphabetIndex.appendChild(allButton);
            
            // Add alphabet letters
            alphabet.forEach(letter => {
                const letterElement = document.createElement('div');
                letterElement.className = 'alphabet-letter';
                letterElement.textContent = letter;
                letterElement.dataset.letter = letter;
                alphabetIndex.appendChild(letterElement);
            });
        }

        // Generate tool cards
        function generateToolCards() {
            toolsGrid.innerHTML = '';
            
            aiTools.forEach(tool => {
                const toolCard = document.createElement('div');
                toolCard.className = 'tool-card fade-in';
                toolCard.dataset.name = tool.name.toLowerCase();
                toolCard.dataset.category = tool.category;
                toolCard.dataset.letter = tool.name.charAt(0).toUpperCase();
                
                toolCard.innerHTML = `
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas ${tool.icon}"></i>
                        </div>
                        <div>
                            <h3 class="tool-title">${tool.name}</h3>
                            <span class="tool-category">${getCategoryName(tool.category)}</span>
                        </div>
                    </div>
                    <p class="tool-description">${tool.description}</p>
                    <div class="tool-tags">
                        ${tool.tags.map(tag => `<span class="tool-tag">${tag}</span>`).join('')}
                    </div>
                    <button class="tool-btn">Visit Tool</button>
                `;
                
                toolsGrid.appendChild(toolCard);
            });
        }

        // Generate trending cards
        function generateTrendingCards() {
            trendingSlider.innerHTML = '';
            
            // Get trending tools based on IDs
            const trendingList = aiTools.filter(tool => trendingTools.includes(tool.id));
            
            trendingList.forEach((tool, index) => {
                const trendingCard = document.createElement('div');
                trendingCard.className = 'trending-card slide-up';
                
                // Add badge for top 3
                let badge = '';
                if (index < 3) {
                    badge = `<span class="trending-badge">Top ${index + 1}</span>`;
                }
                
                trendingCard.innerHTML = `
                    ${badge}
                    <div class="tool-header">
                        <div class="tool-icon">
                            <i class="fas ${tool.icon}"></i>
                        </div>
                        <div>
                            <h3 class="tool-title">${tool.name}</h3>
                            <span class="tool-category">${getCategoryName(tool.category)}</span>
                        </div>
                    </div>
                    <p class="tool-description">${tool.description}</p>
                    <div class="tool-tags">
                        ${tool.tags.map(tag => `<span class="tool-tag">${tag}</span>`).join('')}
                    </div>
                    <button class="tool-btn">Visit Tool</button>
                `;
                
                trendingSlider.appendChild(trendingCard);
            });
        }

        // Get category display name
        function getCategoryName(category) {
            const categoryNames = {
                'chat': 'Chatbots',
                'image': 'Image Generation',
                'video': 'Video Creation',
                'writing': 'Writing Assistant',
                'coding': 'Coding Assistant',
                'voice': 'Voice & Audio',
                'automation': 'Automation',
                'design': 'Design'
            };
            
            return categoryNames[category] || category;
        }

        // Setup event listeners
        function setupEventListeners() {
            // Mobile menu toggle
            mobileMenuBtn.addEventListener('click', function() {
                mainNav.classList.toggle('active');
                mobileMenuBtn.innerHTML = mainNav.classList.contains('active') 
                    ? '<i class="fas fa-times"></i>' 
                    : '<i class="fas fa-bars"></i>';
            });

            // Close mobile menu when clicking a link
            document.querySelectorAll('nav a').forEach(link => {
                link.addEventListener('click', function() {
                    mainNav.classList.remove('active');
                    mobileMenuBtn.innerHTML = '<i class="fas fa-bars"></i>';
                });
            });

            // Alphabet filter
            alphabetIndex.addEventListener('click', function(e) {
                if (e.target.classList.contains('alphabet-letter')) {
                    // Update active letter
                    document.querySelectorAll('.alphabet-letter').forEach(el => {
                        el.classList.remove('active');
                    });
                    e.target.classList.add('active');
                    
                    // Filter tools
                    const selectedLetter = e.target.dataset.letter;
                    filterToolsByLetter(selectedLetter);
                }
            });

            // Category filter
            categoryButtons.forEach(btn => {
                btn.addEventListener('click', function() {
                    // Update active category
                    categoryButtons.forEach(b => b.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Filter tools
                    const selectedCategory = this.dataset.category;
                    filterToolsByCategory(selectedCategory);
                    
                    // Reset alphabet to "All"
                    document.querySelectorAll('.alphabet-letter').forEach(el => {
                        el.classList.remove('active');
                    });
                    document.querySelector('.alphabet-letter[data-letter="all"]').classList.add('active');
                });
            });

            // Search functionality
            mainSearch.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase().trim();
                
                if (searchTerm.length === 0) {
                    searchAutocomplete.style.display = 'none';
                    filterToolsBySearch('');
                    return;
                }
                
                // Show autocomplete
                const matchingTools = aiTools.filter(tool => 
                    tool.name.toLowerCase().includes(searchTerm) || 
                    tool.description.toLowerCase().includes(searchTerm) ||
                    tool.tags.some(tag => tag.toLowerCase().includes(searchTerm))
                ).slice(0, 5);
                
                if (matchingTools.length > 0) {
                    searchAutocomplete.innerHTML = '';
                    
                    matchingTools.forEach(tool => {
                        const item = document.createElement('div');
                        item.className = 'autocomplete-item';
                        item.textContent = tool.name;
                        item.addEventListener('click', function() {
                            mainSearch.value = tool.name;
                            filterToolsBySearch(tool.name);
                            searchAutocomplete.style.display = 'none';
                        });
                        searchAutocomplete.appendChild(item);
                    });
                    
                    searchAutocomplete.style.display = 'block';
                } else {
                    searchAutocomplete.style.display = 'none';
                }
                
                filterToolsBySearch(searchTerm);
            });

            // Header search
            headerSearch.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase().trim();
                filterToolsBySearch(searchTerm);
                
                // Update main search to match
                if (searchTerm.length > 0) {
                    mainSearch.value = this.value;
                }
            });

            // Trending slider navigation
            sliderPrev.addEventListener('click', function() {
                trendingSlider.scrollBy({
                    left: -300,
                    behavior: 'smooth'
                });
            });

            sliderNext.addEventListener('click', function() {
                trendingSlider.scrollBy({
                    left: 300,
                    behavior: 'smooth'
                });
            });

            // Tool card button clicks
            document.addEventListener('click', function(e) {
                if (e.target.classList.contains('tool-btn')) {
                    const toolName = e.target.closest('.tool-card').querySelector('.tool-title').textContent;
                    alert(`Redirecting to ${toolName}...\n\nIn a real implementation, this would take you to the tool's website.`);
                }
            });

            // Footer category links
            document.querySelectorAll('.footer-column a[data-category]').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const category = this.dataset.category;
                    
                    // Update active category
                    categoryButtons.forEach(b => b.classList.remove('active'));
                    document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');
                    
                    // Filter tools
                    filterToolsByCategory(category);
                    
                    // Scroll to tools section
                    document.getElementById('tools').scrollIntoView({ behavior: 'smooth' });
                });
            });

            // Close autocomplete when clicking outside
            document.addEventListener('click', function(e) {
                if (!e.target.closest('.main-search')) {
                    searchAutocomplete.style.display = 'none';
                }
            });
        }

        // Filter tools by letter
        function filterToolsByLetter(letter) {
            const toolCards = document.querySelectorAll('.tool-card');
            
            toolCards.forEach(card => {
                if (letter === 'all' || card.dataset.letter === letter) {
                    card.classList.remove('tool-hidden');
                } else {
                    card.classList.add('tool-hidden');
                }
            });
        }

        // Filter tools by category
        function filterToolsByCategory(category) {
            const toolCards = document.querySelectorAll('.tool-card');
            
            toolCards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.classList.remove('tool-hidden');
                } else {
                    card.classList.add('tool-hidden');
                }
            });
            
            // Update alphabet to "All"
            document.querySelectorAll('.alphabet-letter').forEach(el => {
                el.classList.remove('active');
            });
            document.querySelector('.alphabet-letter[data-letter="all"]').classList.add('active');
        }

        // Filter tools by search term
        function filterToolsBySearch(searchTerm) {
            const toolCards = document.querySelectorAll('.tool-card');
            
            if (searchTerm.length === 0) {
                toolCards.forEach(card => {
                    card.classList.remove('tool-hidden');
                });
                return;
            }
            
            toolCards.forEach(card => {
                const toolName = card.dataset.name;
                const toolDescription = card.querySelector('.tool-description').textContent.toLowerCase();
                const toolTags = Array.from(card.querySelectorAll('.tool-tag')).map(tag => tag.textContent.toLowerCase());
                
                if (toolName.includes(searchTerm) || 
                    toolDescription.includes(searchTerm) ||
                    toolTags.some(tag => tag.includes(searchTerm))) {
                    card.classList.remove('tool-hidden');
                } else {
                    card.classList.add('tool-hidden');
                }
            });
            
            // Update category filter to "All"
            categoryButtons.forEach(b => b.classList.remove('active'));
            document.querySelector('.category-btn[data-category="all"]').classList.add('active');
            
            // Update alphabet to "All"
            document.querySelectorAll('.alphabet-letter').forEach(el => {
                el.classList.remove('active');
            });
            document.querySelector('.alphabet-letter[data-letter="all"]').classList.add('active');
        }

        // Setup animations on scroll
        function setupAnimations() {
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            };
            
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('fade-in');
                    }
                });
            }, observerOptions);
            
            // Observe elements that should animate on scroll
            document.querySelectorAll('.tool-card, .category-card, .blog-card').forEach(el => {
                observer.observe(el);
            });
        }
    </script>
</body>
</html>
