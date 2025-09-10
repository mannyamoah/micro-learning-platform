-- Create a sample instructor user (in production, this would be created through normal registration)
INSERT INTO public.users (
    id, 
    email, 
    first_name, 
    last_name, 
    experience_level
) VALUES (
    '550e8400-e29b-41d4-a716-446655440000', -- Fixed UUID for demo
    'instructor@propertylearning.com',
    'Sarah',
    'Johnson',
    'advanced'
) ON CONFLICT (id) DO NOTHING;

-- Insert sample courses
INSERT INTO public.courses (
    id,
    title,
    description,
    thumbnail_url,
    difficulty,
    category,
    tags,
    learning_objectives,
    instructor_id,
    is_published
) VALUES 

-- Course 1: Property Investment Fundamentals
(
    '11111111-1111-1111-1111-111111111111',
    'Property Investment Fundamentals',
    'Learn the essential foundations of property investment, including market analysis, financing options, and risk assessment strategies. Perfect for beginners who want to start their property investment journey with confidence.',
    'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    'beginner',
    'property-investment',
    ARRAY['fundamentals', 'beginners', 'financing', 'market-analysis'],
    ARRAY[
        'Understand different property investment strategies',
        'Learn how to analyze property markets',
        'Master property financing options',
        'Identify and assess investment risks',
        'Calculate property returns and yields'
    ],
    '550e8400-e29b-41d4-a716-446655440000',
    true
),

-- Course 2: Buy-to-Let Investment Strategies
(
    '22222222-2222-2222-2222-222222222222',
    'Buy-to-Let Investment Strategies',
    'Master the art of buy-to-let property investments. Learn about rental yields, tenant management, property management, and how to build a profitable buy-to-let portfolio.',
    'https://images.unsplash.com/photo-1582407947304-fd86f028f716?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    'intermediate',
    'property-investment',
    ARRAY['buy-to-let', 'rental', 'portfolio', 'tenant-management'],
    ARRAY[
        'Calculate rental yields and cash flow',
        'Understand buy-to-let mortgage products',
        'Learn tenant screening and management',
        'Master property maintenance strategies',
        'Build a diversified property portfolio'
    ],
    '550e8400-e29b-41d4-a716-446655440000',
    true
),

-- Course 3: Commercial Property Investment
(
    '33333333-3333-3333-3333-333333333333',
    'Commercial Property Investment',
    'Explore the world of commercial real estate investment. Learn about office buildings, retail spaces, industrial properties, and advanced valuation methods for commercial assets.',
    'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80',
    'advanced',
    'property-investment',
    ARRAY['commercial', 'office', 'retail', 'industrial', 'valuation'],
    ARRAY[
        'Understand commercial property types',
        'Master commercial property valuation',
        'Learn lease structures and negotiations',
        'Analyze commercial market trends',
        'Structure commercial property deals'
    ],
    '550e8400-e29b-41d4-a716-446655440000',
    true
);

-- Insert sample lessons for Course 1: Property Investment Fundamentals
INSERT INTO public.lessons (
    id,
    course_id,
    title,
    description,
    video_url,
    duration,
    order_index,
    resources,
    quiz_questions,
    is_preview
) VALUES 

-- Course 1 Lessons
(
    'lesson-1-1',
    '11111111-1111-1111-1111-111111111111',
    'Introduction to Property Investment',
    'Welcome to property investment! Learn what property investment is, different types of property investments, and why property can be a great wealth-building tool.',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    480, -- 8 minutes
    1,
    '[
        {
            "title": "Property Investment Glossary",
            "type": "pdf",
            "url": "https://example.com/resources/glossary.pdf"
        },
        {
            "title": "Investment Calculator Spreadsheet",
            "type": "spreadsheet",
            "url": "https://example.com/resources/calculator.xlsx"
        }
    ]',
    '[
        {
            "question": "What is the main benefit of property investment?",
            "type": "multiple-choice",
            "options": ["Quick returns", "Long-term wealth building", "No risk involved", "Guaranteed profits"],
            "correct_answer": 1,
            "explanation": "Property investment is primarily a long-term wealth building strategy through capital appreciation and rental income."
        },
        {
            "question": "Property investment requires no initial capital.",
            "type": "true-false",
            "options": ["True", "False"],
            "correct_answer": 1,
            "explanation": "Property investment typically requires significant initial capital for deposits, fees, and other costs."
        }
    ]',
    true -- This is a preview lesson
),

(
    'lesson-1-2',
    '11111111-1111-1111-1111-111111111111',
    'Property Types and Investment Strategies',
    'Explore different property types including residential, commercial, and mixed-use properties. Understand various investment strategies like buy-and-hold, fix-and-flip, and BRRRR.',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    720, -- 12 minutes
    2,
    '[
        {
            "title": "Property Types Comparison Chart",
            "type": "pdf",
            "url": "https://example.com/resources/property-types.pdf"
        }
    ]',
    '[
        {
            "question": "What does BRRRR stand for?",
            "type": "multiple-choice",
            "options": ["Buy, Rent, Refinance, Repeat, Retire", "Buy, Refurbish, Rent, Refinance, Repeat", "Build, Rent, Refinance, Repeat, Retire", "Buy, Renovate, Rent, Resell, Repeat"],
            "correct_answer": 1,
            "explanation": "BRRRR stands for Buy, Refurbish, Rent, Refinance, Repeat - a popular property investment strategy."
        }
    ]',
    false
),

(
    'lesson-1-3',
    '11111111-1111-1111-1111-111111111111',
    'Market Analysis and Location Research',
    'Learn how to analyze property markets, understand supply and demand factors, research growth areas, and identify emerging opportunities.',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    900, -- 15 minutes
    3,
    '[
        {
            "title": "Market Analysis Checklist",
            "type": "pdf",
            "url": "https://example.com/resources/market-analysis.pdf"
        },
        {
            "title": "Location Research Tools",
            "type": "link",
            "url": "https://example.com/tools/location-research"
        }
    ]',
    '[
        {
            "question": "Which factor is most important when analyzing a property market?",
            "type": "multiple-choice",
            "options": ["Population growth", "Employment opportunities", "Infrastructure development", "All of the above"],
            "correct_answer": 3,
            "explanation": "All factors - population growth, employment, and infrastructure - are crucial for market analysis."
        }
    ]',
    false
);

-- Insert sample lessons for Course 2: Buy-to-Let Investment Strategies  
INSERT INTO public.lessons (
    id,
    course_id,
    title,
    description,
    video_url,
    duration,
    order_index,
    resources,
    quiz_questions,
    is_preview
) VALUES 

(
    'lesson-2-1',
    '22222222-2222-2222-2222-222222222222',
    'Understanding Rental Yields',
    'Master the calculation of gross and net rental yields. Learn how to compare properties based on their yield potential and understand what constitutes a good rental yield.',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    600, -- 10 minutes
    1,
    '[
        {
            "title": "Yield Calculator Tool",
            "type": "spreadsheet",
            "url": "https://example.com/resources/yield-calculator.xlsx"
        }
    ]',
    '[
        {
            "question": "What is the formula for gross rental yield?",
            "type": "multiple-choice",
            "options": ["(Annual Rent / Property Value) × 100", "(Monthly Rent / Property Value) × 100", "(Property Value / Annual Rent) × 100", "(Annual Rent - Expenses) / Property Value × 100"],
            "correct_answer": 0,
            "explanation": "Gross rental yield is calculated as (Annual Rent / Property Value) × 100."
        }
    ]',
    true
),

(
    'lesson-2-2',
    '22222222-2222-2222-2222-222222222222',
    'Buy-to-Let Mortgages and Financing',
    'Understand buy-to-let mortgage products, lending criteria, deposit requirements, and how to structure financing for your buy-to-let investments.',
    'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    780, -- 13 minutes
    2,
    '[
        {
            "title": "Mortgage Comparison Guide",
            "type": "pdf",
            "url": "https://example.com/resources/mortgage-guide.pdf"
        }
    ]',
    '[]',
    false
);

-- Note: In a production environment, you would continue adding more lessons for all courses
-- For brevity, I'm including just a few sample lessons to demonstrate the structure