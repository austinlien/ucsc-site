// UCSC Course Planner - Department-based Navigation
class UCSCCoursePlanner {
    constructor() {
        this.departmentsData = null;
        this.coursesData = null;
        this.config = null;
        this.selectedDepartment = null;
        this.selectedMajor = null;
        this.currentYear = null;
        this.currentQuarter = null;
        
        // DOM elements
        this.elements = {
            departmentSelection: document.querySelector('.department-selection'),
            majorSelection: document.getElementById('major-selection'),
            courseRequirementsSection: document.getElementById('course-requirements'),
            selectedMajorSpan: document.getElementById('selected-major'),
            coursesGrid: document.getElementById('courses-grid'),
            academicYearSelect: document.getElementById('academic-year'),
            quarterSelect: document.getElementById('quarter'),
            courseModal: document.getElementById('course-modal'),
            searchModal: document.getElementById('search-modal'),
            closeModal: document.querySelector('.close'),
            closeSearchModal: document.getElementById('close-search'),
            searchInput: document.getElementById('course-search'),
            searchBtn: document.getElementById('search-btn'),
            backToDepartmentsBtn: document.getElementById('back-to-departments')
        };
        
        this.init();
    }
    
    async init() {
        try {
            // Load configuration and data
            await this.loadData();
            
            // Initialize DOM elements
            this.initializeElements();
            
            // Set up event listeners
            this.initializeEventListeners();
            
            // Generate department cards dynamically
            this.generateDepartmentCards();
            
            // Set default values
            this.currentYear = this.config.defaultYear;
            this.currentQuarter = this.config.defaultQuarter;
            
            console.log('UCSC Course Planner initialized successfully');
        } catch (error) {
            console.error('Failed to initialize UCSC Course Planner:', error);
            this.showError('Failed to load application data. Please refresh the page.');
        }
    }
    
    async loadData() {
        try {
            // Load all data files in parallel
            const [departmentsResponse, coursesResponse, configResponse] = await Promise.all([
                fetch('data/ucsc_departments.json'),
                fetch('data/courses.json'),
                fetch('data/config.json')
            ]);
            
            if (!departmentsResponse.ok || !coursesResponse.ok || !configResponse.ok) {
                throw new Error('Failed to load data files');
            }
            
            this.departmentsData = await departmentsResponse.json();
            this.coursesData = await coursesResponse.json();
            this.config = await configResponse.json();
            
            // Validate data structure
            this.validateData();
            
        } catch (error) {
            console.error('Error loading data:', error);
            throw error;
        }
    }
    
    validateData() {
        if (!this.departmentsData?.departments || !this.coursesData || !this.config) {
            throw new Error('Invalid data structure');
        }
    }
    
    initializeElements() {
        // Elements are already defined in constructor
    }
    
    initializeEventListeners() {
        // Search functionality
        this.elements.searchBtn.addEventListener('click', () => {
            this.performSearch();
        });
        
        this.elements.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch();
            }
        });
        
        // Back to departments
        this.elements.backToDepartmentsBtn.addEventListener('click', () => {
            this.showDepartments();
        });
        
        // Filter changes
        this.elements.academicYearSelect.addEventListener('change', (e) => {
            this.currentYear = e.target.value;
            if (this.selectedMajor) {
                this.displayCourses();
            }
        });

        this.elements.quarterSelect.addEventListener('change', (e) => {
            this.currentQuarter = e.target.value;
            if (this.selectedMajor) {
                this.displayCourses();
            }
        });

        // Modal close
        this.elements.closeModal.addEventListener('click', () => {
            this.elements.courseModal.style.display = 'none';
        });
        
        this.elements.closeSearchModal.addEventListener('click', () => {
            this.elements.searchModal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === this.elements.courseModal) {
                this.elements.courseModal.style.display = 'none';
            }
            if (event.target === this.elements.searchModal) {
                this.elements.searchModal.style.display = 'none';
            }
        });
    }
    
    generateDepartmentCards() {
        const departmentGrid = document.querySelector('.department-grid');
        if (!departmentGrid) {
            console.error('Department grid container not found');
            return;
        }
        
        departmentGrid.innerHTML = '';
        
        for (const [deptId, deptInfo] of Object.entries(this.departmentsData.departments)) {
            const departmentCard = this.createDepartmentCard(deptId, deptInfo);
            departmentGrid.appendChild(departmentCard);
        }
    }
    
    createDepartmentCard(deptId, deptInfo) {
        const card = document.createElement('button');
        card.className = 'department-card';
        card.setAttribute('data-department', deptId);
        
        // Apply custom color if available
        const cardStyle = deptInfo.color ? `border-left: 5px solid ${deptInfo.color};` : '';
        card.style.cssText = cardStyle;
        
        const majorCount = Object.keys(deptInfo.majors).length;
        
        card.innerHTML = `
            <i class="${deptInfo.icon}"></i>
            <h3>${deptInfo.name}</h3>
            <p>${deptInfo.description}</p>
            <div class="major-count">${majorCount} Major${majorCount !== 1 ? 's' : ''}</div>
        `;
        
        card.addEventListener('click', () => this.selectDepartment(deptId));
        
        return card;
    }
    
    selectDepartment(deptId) {
        if (!this.departmentsData.departments[deptId]) {
            console.error(`Department not found: ${deptId}`);
            return;
        }
        
        this.selectedDepartment = deptId;
        const deptInfo = this.departmentsData.departments[deptId];
        
        // Hide department selection, show major selection
        this.elements.departmentSelection.style.display = 'none';
        this.elements.majorSelection.style.display = 'block';
        
        // Generate major cards for this department
        this.generateMajorCards(deptInfo.majors);
        
        // Scroll to major selection
        this.elements.majorSelection.scrollIntoView({ behavior: 'smooth' });
    }
    
    generateMajorCards(majors) {
        const majorGrid = document.querySelector('.major-grid');
        if (!majorGrid) {
            console.error('Major grid container not found');
            return;
        }
        
        majorGrid.innerHTML = '';
        
        for (const [majorId, majorInfo] of Object.entries(majors)) {
            const majorCard = this.createMajorCard(majorId, majorInfo);
            majorGrid.appendChild(majorCard);
        }
    }
    
    createMajorCard(majorId, majorInfo) {
        const card = document.createElement('button');
        card.className = 'major-card';
        card.setAttribute('data-major', majorId);
        
        // Apply custom color if available
        const cardStyle = majorInfo.color ? `border-left: 5px solid ${majorInfo.color};` : '';
        card.style.cssText = cardStyle;
        
        card.innerHTML = `
            <i class="${majorInfo.icon}"></i>
            <h3>${majorInfo.name}</h3>
            <p>${majorInfo.description}</p>
        `;
        
        card.addEventListener('click', () => this.selectMajor(majorId));
        
        return card;
    }
    
    selectMajor(majorId) {
        if (!this.selectedDepartment) {
            console.error('No department selected');
            return;
        }
        
        this.selectedMajor = majorId;
        const majorInfo = this.departmentsData.departments[this.selectedDepartment].majors[majorId];
        
        // Update UI
        this.elements.selectedMajorSpan.textContent = majorInfo.name;
        this.elements.courseRequirementsSection.style.display = 'block';
        
        // Scroll to courses section
        this.elements.courseRequirementsSection.scrollIntoView({ behavior: 'smooth' });
        
        // Display courses
        this.displayCourses();
    }
    
    showDepartments() {
        this.selectedDepartment = null;
        this.selectedMajor = null;
        
        // Hide major selection and course requirements, show department selection
        this.elements.majorSelection.style.display = 'none';
        this.elements.courseRequirementsSection.style.display = 'none';
        this.elements.departmentSelection.style.display = 'block';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    displayCourses() {
        if (!this.selectedMajor) return;
        
        const majorCourses = this.coursesData[this.selectedMajor];
        if (!majorCourses) {
            this.elements.coursesGrid.innerHTML = '<p style="color: #999; font-style: italic; text-align: center; padding: 40px;">No course data available for this major.</p>';
            return;
        }
        
        this.elements.coursesGrid.innerHTML = '';
        
        majorCourses.forEach(course => {
            const courseCard = this.createCourseCard(course);
            this.elements.coursesGrid.appendChild(courseCard);
        });
    }
    
    createCourseCard(course) {
        const card = document.createElement('div');
        card.className = 'course-card';
        card.addEventListener('click', () => this.openCourseModal(course));
        
        // Get current offerings for the selected year and quarter
        const currentOfferings = course.offerings?.[this.currentYear]?.[this.currentQuarter] || [];
        
        card.innerHTML = `
            <h3>${course.title}</h3>
            <div class="course-code">${course.code}</div>
            <p class="course-description">${course.description}</p>
            <div class="course-meta">
                <span class="credits">${course.credits} Credits</span>
                <span class="offerings-count">${currentOfferings.length} offering${currentOfferings.length !== 1 ? 's' : ''}</span>
            </div>
            ${currentOfferings.length > 0 ? this.createOfferingsPreview(currentOfferings) : '<p style="color: #999; font-style: italic;">No offerings for this quarter</p>'}
        `;
        
        return card;
    }
    
    createOfferingsPreview(offerings) {
        const maxPreview = this.config.appSettings.maxOfferingsPreview;
        let preview = '<div class="offerings-preview">';
        
        offerings.slice(0, maxPreview).forEach(offering => {
            preview += `
                <div class="offering-item">
                    <div class="professor-info">
                        <span class="professor-name">${offering.professor.name}</span>
                        ${this.config.appSettings.enableProfessorRatings ? `
                            <div class="rating">
                                <span class="stars">${this.generateStars(offering.professor.rating)}</span>
                                <span class="score">${offering.professor.rating}</span>
                            </div>
                        ` : ''}
                    </div>
                    ${this.config.appSettings.enableGPADisplay ? `<span class="gpa">GPA: ${offering.professor.gpa}</span>` : ''}
                </div>
            `;
        });
        
        if (offerings.length > maxPreview) {
            preview += `<p style="color: #666; font-size: 0.9rem; margin-top: 10px;">+${offerings.length - maxPreview} more offering${offerings.length - maxPreview !== 1 ? 's' : ''}</p>`;
        }
        
        preview += '</div>';
        return preview;
    }
    
    performSearch() {
        const query = this.elements.searchInput.value.trim();
        if (!query) return;
        
        const results = this.searchCourses(query);
        this.displaySearchResults(query, results);
    }
    
    searchCourses(query) {
        const results = [];
        const searchTerm = query.toLowerCase().trim();
        
        // Search through all courses in all majors
        for (const [majorId, courses] of Object.entries(this.coursesData)) {
            for (const course of courses) {
                const courseCode = course.code.toLowerCase();
                const courseTitle = course.title.toLowerCase();
                const courseDescription = course.description.toLowerCase();
                
                if (courseCode.includes(searchTerm) || 
                    courseTitle.includes(searchTerm) || 
                    courseDescription.includes(searchTerm)) {
                    
                    // Find the department and major info
                    let departmentName = 'Unknown';
                    let majorName = 'Unknown';
                    
                    for (const [deptId, deptInfo] of Object.entries(this.departmentsData.departments)) {
                        if (deptInfo.majors[majorId]) {
                            departmentName = deptInfo.name;
                            majorName = deptInfo.majors[majorId].name;
                            break;
                        }
                    }
                    
                    results.push({
                        ...course,
                        departmentName,
                        majorName,
                        majorId
                    });
                }
            }
        }
        
        return results;
    }
    
    displaySearchResults(query, results) {
        const searchQueryElement = document.getElementById('search-query');
        const searchResultsElement = document.getElementById('search-results');
        
        searchQueryElement.textContent = `Results for "${query}"`;
        
        if (results.length === 0) {
            searchResultsElement.innerHTML = '<div class="no-results">No courses found matching your search.</div>';
        } else {
            let html = '';
            results.forEach(course => {
                const avgGPA = this.calculateAverageGPA(course);
                html += `
                    <div class="search-result-item" onclick="ucscPlanner.openCourseModal(${JSON.stringify(course).replace(/"/g, '&quot;')})">
                        <div class="search-result-header">
                            <span class="search-result-code">${course.code}</span>
                            <span class="search-result-gpa">Avg GPA: ${avgGPA}</span>
                        </div>
                        <div class="search-result-title">${course.title}</div>
                        <div class="search-result-description">${course.description}</div>
                        <div class="search-result-meta">
                            <span class="search-result-credits">${course.credits} Credits</span>
                            <span class="search-result-prereq">${course.prerequisites}</span>
                            <span style="color: #003C6C;">${course.departmentName} - ${course.majorName}</span>
                        </div>
                    </div>
                `;
            });
            searchResultsElement.innerHTML = html;
        }
        
        this.elements.searchModal.style.display = 'block';
    }
    
    calculateAverageGPA(course) {
        let totalGPA = 0;
        let count = 0;
        
        if (course.offerings) {
            for (const year of Object.values(course.offerings)) {
                for (const quarter of Object.values(year)) {
                    for (const offering of quarter) {
                        if (offering.professor && offering.professor.gpa) {
                            totalGPA += offering.professor.gpa;
                            count++;
                        }
                    }
                }
            }
        }
        
        return count > 0 ? (totalGPA / count).toFixed(2) : 'N/A';
    }
    
    openCourseModal(course) {
        // Update modal content
        document.getElementById('modal-course-title').textContent = course.title;
        document.getElementById('modal-course-code').textContent = course.code;
        document.getElementById('modal-course-description').textContent = course.description;
        document.getElementById('modal-course-credits').textContent = course.credits;
        document.getElementById('modal-course-prerequisites').textContent = course.prerequisites || 'None';
        
        // Display all offerings for the current year
        this.displayModalOfferings(course);
        
        // Show modal
        this.elements.courseModal.style.display = 'block';
    }
    
    displayModalOfferings(course) {
        const offeringsContainer = document.getElementById('modal-offerings');
        offeringsContainer.innerHTML = '';
        
        if (!course.offerings || !course.offerings[this.currentYear]) {
            offeringsContainer.innerHTML = '<p style="color: #999; font-style: italic;">No offerings available for this academic year.</p>';
            return;
        }
        
        const yearOfferings = course.offerings[this.currentYear];
        const quarters = this.config.quarters;
        
        quarters.forEach(quarter => {
            if (yearOfferings[quarter] && yearOfferings[quarter].length > 0) {
                const quarterHeader = document.createElement('h4');
                quarterHeader.textContent = quarter.charAt(0).toUpperCase() + quarter.slice(1) + ' Quarter';
                quarterHeader.style.marginTop = '20px';
                quarterHeader.style.marginBottom = '10px';
                quarterHeader.style.color = '#003C6C';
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
                            ${this.config.appSettings.enableProfessorRatings ? `
                                <div class="rating">
                                    <span class="stars">${this.generateStars(offering.professor.rating)}</span>
                                    <span class="score">${offering.professor.rating}/5.0 ${this.config.appSettings.enableReviewsCount ? `(${offering.professor.reviews} reviews)` : ''}</span>
                                </div>
                            ` : ''}
                            ${this.config.appSettings.enableGPADisplay ? `<span class="gpa">Average GPA: ${offering.professor.gpa}</span>` : ''}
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
    
    generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }
    
    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'message error';
        errorDiv.textContent = message;
        errorDiv.style.position = 'fixed';
        errorDiv.style.top = '20px';
        errorDiv.style.left = '50%';
        errorDiv.style.transform = 'translateX(-50%)';
        errorDiv.style.zIndex = '9999';
        
        document.body.appendChild(errorDiv);
        
        // Remove error after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.ucscPlanner = new UCSCCoursePlanner();
});
