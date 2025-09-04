// School Course Planner - Flexible Data-Driven Version
class CoursePlanner {
    constructor() {
        this.majorsData = null;
        this.coursesData = null;
        this.config = null;
        this.selectedMajor = null;
        this.currentYear = null;
        this.currentQuarter = null;
        
        // DOM elements
        this.elements = {
            courseRequirementsSection: null,
            selectedMajorSpan: null,
            coursesGrid: null,
            academicYearSelect: null,
            quarterSelect: null,
            courseModal: null,
            closeModal: null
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
            
            // Generate major cards dynamically
            this.generateMajorCards();
            
            // Populate filter dropdowns
            this.populateFilters();
            
            // Set default values
            this.currentYear = this.config.defaultYear;
            this.currentQuarter = this.config.defaultQuarter;
            
            console.log('Course Planner initialized successfully');
        } catch (error) {
            console.error('Failed to initialize Course Planner:', error);
            this.showError('Failed to load application data. Please refresh the page.');
        }
    }
    
    async loadData() {
        try {
            // Load all data files in parallel
            const [majorsResponse, coursesResponse, configResponse] = await Promise.all([
                fetch('data/majors.json'),
                fetch('data/courses.json'),
                fetch('data/config.json')
            ]);
            
            if (!majorsResponse.ok || !coursesResponse.ok || !configResponse.ok) {
                throw new Error('Failed to load data files');
            }
            
            this.majorsData = await majorsResponse.json();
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
        if (!this.majorsData?.majors || !this.coursesData || !this.config) {
            throw new Error('Invalid data structure');
        }
        
        // Validate that all majors have corresponding course data
        for (const majorId in this.majorsData.majors) {
            if (!this.coursesData[majorId]) {
                console.warn(`No course data found for major: ${majorId}`);
            }
        }
    }
    
    initializeElements() {
        this.elements.courseRequirementsSection = document.getElementById('course-requirements');
        this.elements.selectedMajorSpan = document.getElementById('selected-major');
        this.elements.coursesGrid = document.getElementById('courses-grid');
        this.elements.academicYearSelect = document.getElementById('academic-year');
        this.elements.quarterSelect = document.getElementById('quarter');
        this.elements.courseModal = document.getElementById('course-modal');
        this.elements.closeModal = document.querySelector('.close');
    }
    
    initializeEventListeners() {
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

        // Close modal when clicking outside
        window.addEventListener('click', (event) => {
            if (event.target === this.elements.courseModal) {
                this.elements.courseModal.style.display = 'none';
            }
        });
    }
    
    generateMajorCards() {
        const majorGrid = document.querySelector('.major-grid');
        if (!majorGrid) {
            console.error('Major grid container not found');
            return;
        }
        
        majorGrid.innerHTML = '';
        
        for (const [majorId, majorInfo] of Object.entries(this.majorsData.majors)) {
            const majorCard = this.createMajorCard(majorId, majorInfo);
            majorGrid.appendChild(majorCard);
        }
    }
    
    populateFilters() {
        // Populate academic year dropdown
        this.elements.academicYearSelect.innerHTML = '';
        this.config.academicYears.forEach(year => {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = `${year} Academic Year`;
            if (year === this.config.defaultYear) {
                option.selected = true;
            }
            this.elements.academicYearSelect.appendChild(option);
        });
        
        // Populate quarter dropdown
        this.elements.quarterSelect.innerHTML = '';
        this.config.quarters.forEach(quarter => {
            const option = document.createElement('option');
            option.value = quarter;
            option.textContent = `${quarter.charAt(0).toUpperCase() + quarter.slice(1)} Quarter`;
            if (quarter === this.config.defaultQuarter) {
                option.selected = true;
            }
            this.elements.quarterSelect.appendChild(option);
        });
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
        if (!this.majorsData.majors[majorId]) {
            console.error(`Major not found: ${majorId}`);
            return;
        }
        
        this.selectedMajor = majorId;
        const majorInfo = this.majorsData.majors[majorId];
        
        // Update UI
        this.elements.selectedMajorSpan.textContent = majorInfo.name;
        this.elements.courseRequirementsSection.style.display = 'block';
        
        // Scroll to courses section
        this.elements.courseRequirementsSection.scrollIntoView({ behavior: 'smooth' });
        
        // Display courses
        this.displayCourses();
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
    new CoursePlanner();
});
