 <style>
        /* --- COPYING CORE THEME VARIABLES --- */
        :root {
            --primary-blue: #003366; 
            --accent-gold: #FFD700;
            --dark-text: #333333;
            --light-bg: #f4f6f8;
            --white: #ffffff;
            --border-color: #e1e4e8;
        }

        * { margin: 0; padding: 0; box-sizing: border-box; font-family: 'Segoe UI', sans-serif; }
        body { background-color: var(--light-bg); color: var(--dark-text); padding-bottom: 80px; }
        a { text-decoration: none; color: inherit; }

        /* --- HEADER (Simplified for consistency) --- */
        header { background: var(--white); box-shadow: 0 2px 10px rgba(0,0,0,0.1); position: sticky; top: 0; z-index: 1000; }
        .nav-container { display: flex; justify-content: space-between; align-items: center; padding: 1rem 5%; }
        .logo { font-size: 1.5rem; font-weight: 800; color: var(--primary-blue); }
        .logo i { color: var(--accent-gold); }
        .btn-cart { color: var(--primary-blue); font-weight: 600; }

        /* --- BOOKLIST FILTER SECTION --- */
        .filter-section {
            background: var(--primary-blue);
            padding: 3rem 5%;
            color: var(--white);
            text-align: center;
        }

        .filter-container {
            max-width: 900px;
            margin: 20px auto 0;
            background: rgba(255,255,255,0.1);
            backdrop-filter: blur(10px);
            padding: 20px;
            border-radius: 10px;
            display: flex;
            gap: 15px;
            flex-wrap: wrap;
            justify-content: center;
        }

        select {
            padding: 12px 20px;
            border-radius: 5px;
            border: none;
            font-size: 1rem;
            min-width: 200px;
            cursor: pointer;
            outline: none;
        }

        .btn-filter {
            background: var(--accent-gold);
            color: var(--primary-blue);
            border: none;
            padding: 12px 30px;
            border-radius: 5px;
            font-weight: bold;
            cursor: pointer;
        }

        /* --- THE BOOKLIST TABLE --- */
        .list-container {
            max-width: 1000px;
            margin: -30px auto 0;
            padding: 0 5%;
            position: relative;
            z-index: 10;
        }

        .book-table-card {
            background: var(--white);
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.08);
            overflow: hidden;
        }

        .list-header {
            padding: 20px;
            border-bottom: 2px solid var(--light-bg);
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .list-header h2 { color: var(--primary-blue); font-size: 1.4rem; }
        .badge { background: #e3f2fd; color: var(--primary-blue); padding: 5px 10px; border-radius: 4px; font-size: 0.85rem; font-weight: bold; }

        .book-item {
            display: grid;
            grid-template-columns: 50px 80px 1fr 120px;
            gap: 20px;
            padding: 20px;
            border-bottom: 1px solid var(--border-color);
            align-items: center;
            transition: 0.2s;
        }

        .book-item:hover { background-color: #fcfcfc; }
        .book-item:last-child { border-bottom: none; }

        /* Custom Checkbox */
        .check-container input { width: 20px; height: 20px; cursor: pointer; accent-color: var(--primary-blue); }

        .book-thumb {
            width: 60px;
            height: 80px;
            background-color: #eee;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #aaa;
            font-size: 1.5rem;
        }

        .book-details h4 { font-size: 1.1rem; color: #222; margin-bottom: 5px; }
        .book-details p { font-size: 0.9rem; color: #666; }
        .book-details .publisher { color: var(--primary-blue); font-size: 0.8rem; font-weight: 600; text-transform: uppercase; }

        .book-price { text-align: right; font-weight: bold; font-size: 1.1rem; color: var(--dark-text); }
        .stock-status { display: block; font-size: 0.75rem; color: #2ecc71; text-align: right; margin-top: 5px; }

        /* --- STICKY BOTTOM BAR --- */
        .sticky-summary {
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            background: var(--white);
            box-shadow: 0 -5px 20px rgba(0,0,0,0.1);
            padding: 15px 5%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 2000;
            border-top: 1px solid var(--accent-gold);
        }

        .total-section span { font-size: 0.9rem; color: #666; }
        .total-price { font-size: 1.5rem; font-weight: 800; color: var(--primary-blue); margin-left: 10px; }

        .btn-add-all {
            background-color: var(--primary-blue);
            color: var(--white);
            padding: 12px 40px;
            border-radius: 50px;
            font-weight: bold;
            border: none;
            cursor: pointer;
            transition: 0.3s;
        }
        .btn-add-all:hover { background-color: #002244; transform: translateY(-2px); }

        /* Mobile Adjustments */
        @media (max-width: 768px) {
            .book-item { grid-template-columns: 40px 1fr 90px; }
            .book-thumb { display: none; } /* Hide images on small screens to save space */
            .filter-container { flex-direction: column; width: 100%; }
            select { width: 100%; }
        }
    </style>

<template>
    <!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booklists | Manchester Institute Bookstore</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    
   
</head>
<body>

   

    <section class="filter-section">
        <h1>Find Your Booklist</h1>
        <p>Select your school and grade to see the required texts for Term 2.</p>
        
        <div class="filter-container">
            <select>
                <option>Select School...</option>
                <option selected>Manchester High School</option>
                <option>Bishop Gibson High</option>
                <option>deCarteret College</option>
                <option>Belair High</option>
            </select>
            <select>
                <option>Select Grade...</option>
                <option>Grade 7</option>
                <option>Grade 8</option>
                <option selected>Grade 9</option>
                <option>Grade 10 (CSEC)</option>
            </select>
            <button class="btn-filter">Load List</button>
        </div>
    </section>

    <div class="list-container">
        <div class="book-table-card">
            <div class="list-header">
                <div>
                    <h2>Manchester High - Grade 9</h2>
                    <span style="font-size: 0.9rem; color: #666;">Academic Year 2025-2026</span>
                </div>
                <span class="badge">9 Items Found</span>
            </div>

            <div class="book-item">
                <div class="check-container"><input type="checkbox" checked></div>
                <div class="book-thumb"><i class="fas fa-calculator"></i></div>
                <div class="book-details">
                    <span class="publisher">Caribbean Educational Publishers</span>
                    <h4>A Complete Course in Mathematics Vol. 2</h4>
                    <p>By Raymond Toolsie</p>
                </div>
                <div>
                    <div class="book-price">$4,500.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

            <div class="book-item">
                <div class="check-container"><input type="checkbox" checked></div>
                <div class="book-thumb"><i class="fas fa-pen-nib"></i></div>
                <div class="book-details">
                    <span class="publisher">Royards</span>
                    <h4>English for All - Book 3</h4>
                    <p>Narinesingh & Seetahal-Maraj</p>
                </div>
                <div>
                    <div class="book-price">$3,200.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

            <div class="book-item">
                <div class="check-container"><input type="checkbox"></div>
                <div class="book-thumb"><i class="fas fa-book-open"></i></div>
                <div class="book-details">
                    <span class="publisher">Penguin Classics</span>
                    <h4>Animal Farm</h4>
                    <p>George Orwell (Required Novel)</p>
                </div>
                <div>
                    <div class="book-price">$1,200.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

            <div class="book-item">
                <div class="check-container"><input type="checkbox" checked></div>
                <div class="book-thumb"><i class="fas fa-flask"></i></div>
                <div class="book-details">
                    <span class="publisher">Macmillan</span>
                    <h4>Integrated Science for Jamaica - Grade 9</h4>
                    <p>Mitchelmore et al.</p>
                </div>
                <div>
                    <div class="book-price">$3,800.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

            <div class="book-item" style="background-color: #fffde7;">
                <div class="check-container"><input type="checkbox"></div>
                <div class="book-thumb"><i class="fas fa-spell-check"></i></div>
                <div class="book-details">
                    <span class="publisher">Oxford</span>
                    <h4>Oxford Student's Dictionary</h4>
                    <p><em>Highly Recommended for all students</em></p>
                </div>
                <div>
                    <div class="book-price">$2,100.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

             <div class="book-item">
                <div class="check-container"><input type="checkbox" checked></div>
                <div class="book-thumb"><i class="fas fa-ruler-combined"></i></div>
                <div class="book-details">
                    <span class="publisher">Helix</span>
                    <h4>Oxford Mathematical Instruments Set</h4>
                    <p>Metal Tin</p>
                </div>
                <div>
                    <div class="book-price">$650.00</div>
                    <span class="stock-status"><i class="fas fa-check-circle"></i> In Stock</span>
                </div>
            </div>

        </div>
    </div>

    <div class="sticky-summary">
        <div class="total-section">
            <span>Selected Total (4 Items):</span>
            <div class="total-price">$12,150.00 JMD</div>
        </div>
        <button class="btn-add-all">Add Selected to Cart <i class="fas fa-arrow-right"></i></button>
    </div>
        <Footer/>

</body>
</html>
</template>