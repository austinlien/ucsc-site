// Sample data for different majors and their required courses
const majorData = {
    'computer-science': {
        name: 'Computer Science',
        courses: [
            {
                code: 'CS101',
                title: 'Introduction to Programming',
                description: 'Fundamental concepts of programming using Python. Covers variables, control structures, functions, and basic data structures.',
                credits: 4,
                prerequisites: 'None',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 9:00-9:50 AM',
                                professor: {
                                    name: 'Dr. Sarah Johnson',
                                    rating: 4.2,
                                    gpa: 3.4,
                                    reviews: 127
                                }
                            },
                            {
                                section: 'B',
                                time: 'TTH 2:00-3:15 PM',
                                professor: {
                                    name: 'Prof. Michael Chen',
                                    rating: 4.5,
                                    gpa: 3.6,
                                    reviews: 89
                                }
                            }
                        ],
                        'winter': [
                            {
                                section: 'A',
                                time: 'MWF 10:00-10:50 AM',
                                professor: {
                                    name: 'Dr. Sarah Johnson',
                                    rating: 4.2,
                                    gpa: 3.4,
                                    reviews: 127
                                }
                            }
                        ],
                        'spring': [
                            {
                                section: 'A',
                                time: 'MWF 11:00-11:50 AM',
                                professor: {
                                    name: 'Prof. Michael Chen',
                                    rating: 4.5,
                                    gpa: 3.6,
                                    reviews: 89
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'CS201',
                title: 'Data Structures and Algorithms',
                description: 'Advanced programming concepts including arrays, linked lists, stacks, queues, trees, and sorting algorithms.',
                credits: 4,
                prerequisites: 'CS101',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'TTH 9:30-10:45 AM',
                                professor: {
                                    name: 'Dr. Emily Rodriguez',
                                    rating: 4.7,
                                    gpa: 3.2,
                                    reviews: 156
                                }
                            }
                        ],
                        'winter': [
                            {
                                section: 'A',
                                time: 'MWF 1:00-1:50 PM',
                                professor: {
                                    name: 'Dr. Emily Rodriguez',
                                    rating: 4.7,
                                    gpa: 3.2,
                                    reviews: 156
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'CS301',
                title: 'Database Systems',
                description: 'Introduction to database design, SQL, normalization, and database management systems.',
                credits: 3,
                prerequisites: 'CS201',
                offerings: {
                    '2024-2025': {
                        'spring': [
                            {
                                section: 'A',
                                time: 'TTH 2:00-3:15 PM',
                                professor: {
                                    name: 'Prof. David Kim',
                                    rating: 4.0,
                                    gpa: 3.5,
                                    reviews: 98
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'CS401',
                title: 'Software Engineering',
                description: 'Software development lifecycle, project management, testing, and team collaboration.',
                credits: 4,
                prerequisites: 'CS301',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 2:00-2:50 PM',
                                professor: {
                                    name: 'Dr. Lisa Wang',
                                    rating: 4.3,
                                    gpa: 3.3,
                                    reviews: 112
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    'business': {
        name: 'Business Administration',
        courses: [
            {
                code: 'BUS101',
                title: 'Introduction to Business',
                description: 'Overview of business concepts, organizational structures, and business environment.',
                credits: 3,
                prerequisites: 'None',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 10:00-10:50 AM',
                                professor: {
                                    name: 'Prof. Robert Smith',
                                    rating: 4.1,
                                    gpa: 3.7,
                                    reviews: 203
                                }
                            }
                        ],
                        'spring': [
                            {
                                section: 'A',
                                time: 'TTH 11:00-12:15 PM',
                                professor: {
                                    name: 'Prof. Robert Smith',
                                    rating: 4.1,
                                    gpa: 3.7,
                                    reviews: 203
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'BUS201',
                title: 'Financial Accounting',
                description: 'Principles of financial accounting, financial statements, and accounting cycles.',
                credits: 4,
                prerequisites: 'BUS101',
                offerings: {
                    '2024-2025': {
                        'winter': [
                            {
                                section: 'A',
                                time: 'MWF 9:00-9:50 AM',
                                professor: {
                                    name: 'Dr. Jennifer Brown',
                                    rating: 4.4,
                                    gpa: 3.1,
                                    reviews: 145
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'BUS301',
                title: 'Marketing Principles',
                description: 'Marketing strategies, consumer behavior, and market research fundamentals.',
                credits: 3,
                prerequisites: 'BUS101',
                offerings: {
                    '2024-2025': {
                        'spring': [
                            {
                                section: 'A',
                                time: 'TTH 1:00-2:15 PM',
                                professor: {
                                    name: 'Prof. Amanda Davis',
                                    rating: 4.6,
                                    gpa: 3.8,
                                    reviews: 167
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    'engineering': {
        name: 'Engineering',
        courses: [
            {
                code: 'ENG101',
                title: 'Engineering Fundamentals',
                description: 'Introduction to engineering principles, problem-solving, and design thinking.',
                credits: 4,
                prerequisites: 'MATH101',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 8:00-8:50 AM',
                                professor: {
                                    name: 'Dr. James Wilson',
                                    rating: 4.0,
                                    gpa: 3.2,
                                    reviews: 134
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'ENG201',
                title: 'Statics and Dynamics',
                description: 'Mechanics of rigid bodies, force systems, and motion analysis.',
                credits: 4,
                prerequisites: 'ENG101, MATH201',
                offerings: {
                    '2024-2025': {
                        'winter': [
                            {
                                section: 'A',
                                time: 'TTH 10:00-11:15 AM',
                                professor: {
                                    name: 'Prof. Maria Garcia',
                                    rating: 4.2,
                                    gpa: 3.0,
                                    reviews: 98
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    'psychology': {
        name: 'Psychology',
        courses: [
            {
                code: 'PSY101',
                title: 'General Psychology',
                description: 'Introduction to the scientific study of behavior and mental processes.',
                credits: 3,
                prerequisites: 'None',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 11:00-11:50 AM',
                                professor: {
                                    name: 'Dr. Patricia Lee',
                                    rating: 4.5,
                                    gpa: 3.6,
                                    reviews: 189
                                }
                            }
                        ],
                        'spring': [
                            {
                                section: 'A',
                                time: 'TTH 9:30-10:45 AM',
                                professor: {
                                    name: 'Dr. Patricia Lee',
                                    rating: 4.5,
                                    gpa: 3.6,
                                    reviews: 189
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'PSY201',
                title: 'Research Methods in Psychology',
                description: 'Experimental design, data analysis, and research methodology in psychology.',
                credits: 4,
                prerequisites: 'PSY101, STAT101',
                offerings: {
                    '2024-2025': {
                        'winter': [
                            {
                                section: 'A',
                                time: 'MWF 1:00-1:50 PM',
                                professor: {
                                    name: 'Prof. Kevin Taylor',
                                    rating: 4.3,
                                    gpa: 3.4,
                                    reviews: 76
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    'biology': {
        name: 'Biology',
        courses: [
            {
                code: 'BIO101',
                title: 'General Biology I',
                description: 'Introduction to biological principles, cell structure, and basic genetics.',
                credits: 4,
                prerequisites: 'None',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'MWF 9:00-9:50 AM',
                                professor: {
                                    name: 'Dr. Susan Martinez',
                                    rating: 4.1,
                                    gpa: 3.3,
                                    reviews: 156
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'BIO201',
                title: 'General Biology II',
                description: 'Continuation of biological principles, evolution, and ecology.',
                credits: 4,
                prerequisites: 'BIO101',
                offerings: {
                    '2024-2025': {
                        'spring': [
                            {
                                section: 'A',
                                time: 'MWF 10:00-10:50 AM',
                                professor: {
                                    name: 'Dr. Susan Martinez',
                                    rating: 4.1,
                                    gpa: 3.3,
                                    reviews: 156
                                }
                            }
                        ]
                    }
                }
            }
        ]
    },
    'english': {
        name: 'English Literature',
        courses: [
            {
                code: 'ENG101',
                title: 'Composition and Rhetoric',
                description: 'Development of writing skills, critical thinking, and argumentation.',
                credits: 3,
                prerequisites: 'None',
                offerings: {
                    '2024-2025': {
                        'fall': [
                            {
                                section: 'A',
                                time: 'TTH 9:30-10:45 AM',
                                professor: {
                                    name: 'Prof. Elizabeth White',
                                    rating: 4.4,
                                    gpa: 3.5,
                                    reviews: 178
                                }
                            }
                        ],
                        'spring': [
                            {
                                section: 'A',
                                time: 'MWF 1:00-1:50 PM',
                                professor: {
                                    name: 'Prof. Elizabeth White',
                                    rating: 4.4,
                                    gpa: 3.5,
                                    reviews: 178
                                }
                            }
                        ]
                    }
                }
            },
            {
                code: 'ENG201',
                title: 'British Literature Survey',
                description: 'Survey of major British authors and literary movements from medieval to modern periods.',
                credits: 3,
                prerequisites: 'ENG101',
                offerings: {
                    '2024-2025': {
                        'winter': [
                            {
                                section: 'A',
                                time: 'TTH 11:00-12:15 PM',
                                professor: {
                                    name: 'Dr. Thomas Anderson',
                                    rating: 4.2,
                                    gpa: 3.7,
                                    reviews: 92
                                }
                            }
                        ]
                    }
                }
            }
        ]
    }
};

// Global variables
let selectedMajor = null;
let currentYear = '2024-2025';
let currentQuarter = 'fall';

// DOM elements
const courseRequirementsSection = document.getElementById('course-requirements');
const selectedMajorSpan = document.getElementById('selected-major');
const coursesGrid = document.getElementById('courses-grid');
const academicYearSelect = document.getElementById('academic-year');
const quarterSelect = document.getElementById('quarter');
const courseModal = document.getElementById('course-modal');
const closeModal = document.querySelector('.close');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
});

function initializeEventListeners() {
    // Major selection
    const majorCards = document.querySelectorAll('.major-card');
    majorCards.forEach(card => {
        card.addEventListener('click', function() {
            const major = this.getAttribute('data-major');
            selectMajor(major);
        });
    });

    // Filter changes
    academicYearSelect.addEventListener('change', function() {
        currentYear = this.value;
        if (selectedMajor) {
            displayCourses();
        }
    });

    quarterSelect.addEventListener('change', function() {
        currentQuarter = this.value;
        if (selectedMajor) {
            displayCourses();
        }
    });

    // Modal close
    closeModal.addEventListener('click', function() {
        courseModal.style.display = 'none';
    });

    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === courseModal) {
            courseModal.style.display = 'none';
        }
    });
}

function selectMajor(major) {
    selectedMajor = major;
    const majorInfo = majorData[major];
    
    // Update UI
    selectedMajorSpan.textContent = majorInfo.name;
    courseRequirementsSection.style.display = 'block';
    
    // Scroll to courses section
    courseRequirementsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Display courses
    displayCourses();
}

function displayCourses() {
    if (!selectedMajor) return;
    
    const majorInfo = majorData[selectedMajor];
    coursesGrid.innerHTML = '';
    
    majorInfo.courses.forEach(course => {
        const courseCard = createCourseCard(course);
        coursesGrid.appendChild(courseCard);
    });
}

function createCourseCard(course) {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.addEventListener('click', () => openCourseModal(course));
    
    // Get current offerings for the selected year and quarter
    const currentOfferings = course.offerings?.[currentYear]?.[currentQuarter] || [];
    
    card.innerHTML = `
        <h3>${course.title}</h3>
        <div class="course-code">${course.code}</div>
        <p class="course-description">${course.description}</p>
        <div class="course-meta">
            <span class="credits">${course.credits} Credits</span>
            <span class="offerings-count">${currentOfferings.length} offering${currentOfferings.length !== 1 ? 's' : ''}</span>
        </div>
        ${currentOfferings.length > 0 ? createOfferingsPreview(currentOfferings) : '<p style="color: #999; font-style: italic;">No offerings for this quarter</p>'}
    `;
    
    return card;
}

function createOfferingsPreview(offerings) {
    let preview = '<div class="offerings-preview">';
    
    offerings.slice(0, 3).forEach(offering => {
        preview += `
            <div class="offering-item">
                <div class="professor-info">
                    <span class="professor-name">${offering.professor.name}</span>
                    <div class="rating">
                        <span class="stars">${'★'.repeat(Math.floor(offering.professor.rating))}${'☆'.repeat(5 - Math.floor(offering.professor.rating))}</span>
                        <span class="score">${offering.professor.rating}</span>
                    </div>
                </div>
                <span class="gpa">GPA: ${offering.professor.gpa}</span>
            </div>
        `;
    });
    
    if (offerings.length > 3) {
        preview += `<p style="color: #666; font-size: 0.9rem; margin-top: 10px;">+${offerings.length - 3} more offering${offerings.length - 3 !== 1 ? 's' : ''}</p>`;
    }
    
    preview += '</div>';
    return preview;
}

function openCourseModal(course) {
    // Update modal content
    document.getElementById('modal-course-title').textContent = course.title;
    document.getElementById('modal-course-code').textContent = course.code;
    document.getElementById('modal-course-description').textContent = course.description;
    document.getElementById('modal-course-credits').textContent = course.credits;
    document.getElementById('modal-course-prerequisites').textContent = course.prerequisites || 'None';
    
    // Display all offerings for the current year
    displayModalOfferings(course);
    
    // Show modal
    courseModal.style.display = 'block';
}

function displayModalOfferings(course) {
    const offeringsContainer = document.getElementById('modal-offerings');
    offeringsContainer.innerHTML = '';
    
    if (!course.offerings || !course.offerings[currentYear]) {
        offeringsContainer.innerHTML = '<p style="color: #999; font-style: italic;">No offerings available for this academic year.</p>';
        return;
    }
    
    const yearOfferings = course.offerings[currentYear];
    const quarters = ['fall', 'winter', 'spring', 'summer'];
    
    quarters.forEach(quarter => {
        if (yearOfferings[quarter] && yearOfferings[quarter].length > 0) {
            const quarterHeader = document.createElement('h4');
            quarterHeader.textContent = quarter.charAt(0).toUpperCase() + quarter.slice(1) + ' Quarter';
            quarterHeader.style.marginTop = '20px';
            quarterHeader.style.marginBottom = '10px';
            quarterHeader.style.color = '#667eea';
            offeringsContainer.appendChild(quarterHeader);
            
            yearOfferings[quarter].forEach(offering => {
                const offeringCard = document.createElement('div');
                offeringCard.className = 'offering-card';
                
                offeringCard.innerHTML = `
                    <div class="offering-header">
                        <span class="section-info">Section ${offering.section}</span>
                        <span class="time-info">${offering.time}</span>
                    </div>
                    <div class="professor-details">
                        <strong>Professor:</strong> ${offering.professor.name}
                    </div>
                    <div class="professor-stats">
                        <div class="rating">
                            <span class="stars">${'★'.repeat(Math.floor(offering.professor.rating))}${'☆'.repeat(5 - Math.floor(offering.professor.rating))}</span>
                            <span class="score">${offering.professor.rating}/5.0 (${offering.professor.reviews} reviews)</span>
                        </div>
                        <span class="gpa">Average GPA: ${offering.professor.gpa}</span>
                    </div>
                `;
                
                offeringsContainer.appendChild(offeringCard);
            });
        }
    });
    
    if (offeringsContainer.children.length === 0) {
        offeringsContainer.innerHTML = '<p style="color: #999; font-style: italic;">No offerings available for this academic year.</p>';
    }
}

// Utility function to generate star rating display
function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return '★'.repeat(fullStars) + 
           (hasHalfStar ? '☆' : '') + 
           '☆'.repeat(emptyStars);
}
