// Admin interface for Course Planner
class CoursePlannerAdmin {
    constructor() {
        this.majorsData = null;
        this.coursesData = null;
        this.config = null;
        
        this.init();
    }
    
    async init() {
        try {
            await this.loadData();
            this.initializeEventListeners();
            this.populateMajorsList();
            this.populateCourseMajorSelect();
            this.setupPreview();
        } catch (error) {
            console.error('Failed to initialize admin:', error);
            this.showError('Failed to load admin interface');
        }
    }
    
    async loadData() {
        try {
            const [majorsResponse, coursesResponse, configResponse] = await Promise.all([
                fetch('data/majors.json'),
                fetch('data/courses.json'),
                fetch('data/config.json')
            ]);
            
            this.majorsData = await majorsResponse.json();
            this.coursesData = await coursesResponse.json();
            this.config = await configResponse.json();
        } catch (error) {
            console.error('Error loading data:', error);
            throw error;
        }
    }
    
    initializeEventListeners() {
        // Major form
        document.getElementById('major-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addMajor();
        });
        
        // Course form
        document.getElementById('course-form').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addCourse();
        });
        
        // Export/Import
        document.getElementById('export-data').addEventListener('click', () => {
            this.exportData();
        });
        
        document.getElementById('import-data').addEventListener('click', () => {
            document.getElementById('import-file').click();
        });
        
        document.getElementById('import-file').addEventListener('change', (e) => {
            this.importData(e.target.files[0]);
        });
    }
    
    setupPreview() {
        const inputs = ['major-id', 'major-name', 'major-icon', 'major-description', 'major-color'];
        inputs.forEach(id => {
            document.getElementById(id).addEventListener('input', () => {
                this.updatePreview();
            });
        });
    }
    
    updatePreview() {
        const id = document.getElementById('major-id').value;
        const name = document.getElementById('major-name').value;
        const icon = document.getElementById('major-icon').value;
        const description = document.getElementById('major-description').value;
        const color = document.getElementById('major-color').value;
        
        if (name && icon && description) {
            const preview = document.getElementById('major-preview');
            preview.style.display = 'block';
            preview.style.borderLeftColor = color;
            
            document.getElementById('preview-icon').className = icon;
            document.getElementById('preview-name').textContent = name;
            document.getElementById('preview-description').textContent = description;
        } else {
            document.getElementById('major-preview').style.display = 'none';
        }
    }
    
    async addMajor() {
        const majorId = document.getElementById('major-id').value;
        const majorName = document.getElementById('major-name').value;
        const majorIcon = document.getElementById('major-icon').value;
        const majorDescription = document.getElementById('major-description').value;
        const majorColor = document.getElementById('major-color').value;
        
        // Validate major ID
        if (!/^[a-z0-9-]+$/.test(majorId)) {
            this.showError('Major ID must contain only lowercase letters, numbers, and hyphens');
            return;
        }
        
        // Check if major already exists
        if (this.majorsData.majors[majorId]) {
            this.showError('Major with this ID already exists');
            return;
        }
        
        // Add to majors data
        this.majorsData.majors[majorId] = {
            name: majorName,
            icon: majorIcon,
            description: majorDescription,
            color: majorColor
        };
        
        // Initialize empty courses array for this major
        this.coursesData[majorId] = [];
        
        // Save data
        await this.saveData();
        
        // Update UI
        this.populateMajorsList();
        this.populateCourseMajorSelect();
        this.clearMajorForm();
        
        this.showSuccess(`Major "${majorName}" added successfully!`);
    }
    
    async addCourse() {
        const majorId = document.getElementById('course-major').value;
        const courseCode = document.getElementById('course-code').value;
        const courseTitle = document.getElementById('course-title').value;
        const courseDescription = document.getElementById('course-description').value;
        const courseCredits = parseInt(document.getElementById('course-credits').value);
        const coursePrerequisites = document.getElementById('course-prerequisites').value;
        
        if (!majorId) {
            this.showError('Please select a major');
            return;
        }
        
        // Check if course already exists
        const existingCourse = this.coursesData[majorId].find(course => course.code === courseCode);
        if (existingCourse) {
            this.showError('Course with this code already exists for this major');
            return;
        }
        
        // Create new course
        const newCourse = {
            code: courseCode,
            title: courseTitle,
            description: courseDescription,
            credits: courseCredits,
            prerequisites: coursePrerequisites || 'None',
            offerings: {
                [this.config.defaultYear]: {
                    [this.config.defaultQuarter]: []
                }
            }
        };
        
        // Add to courses data
        this.coursesData[majorId].push(newCourse);
        
        // Save data
        await this.saveData();
        
        // Update UI
        this.populateMajorsList();
        this.clearCourseForm();
        
        this.showSuccess(`Course "${courseCode}" added to ${this.majorsData.majors[majorId].name}!`);
    }
    
    populateMajorsList() {
        const container = document.getElementById('majors-list');
        container.innerHTML = '';
        
        for (const [majorId, majorInfo] of Object.entries(this.majorsData.majors)) {
            const majorDiv = document.createElement('div');
            majorDiv.className = 'course-item';
            majorDiv.style.borderLeftColor = majorInfo.color;
            
            const courseCount = this.coursesData[majorId] ? this.coursesData[majorId].length : 0;
            
            majorDiv.innerHTML = `
                <h4><i class="${majorInfo.icon}"></i> ${majorInfo.name}</h4>
                <p>${majorInfo.description}</p>
                <div class="course-meta">
                    <span><strong>ID:</strong> ${majorId}</span>
                    <span><strong>Courses:</strong> ${courseCount}</span>
                    <span><strong>Color:</strong> <span style="color: ${majorInfo.color}">●</span> ${majorInfo.color}</span>
                </div>
            `;
            
            container.appendChild(majorDiv);
        }
    }
    
    populateCourseMajorSelect() {
        const select = document.getElementById('course-major');
        select.innerHTML = '<option value="">Choose a major...</option>';
        
        for (const [majorId, majorInfo] of Object.entries(this.majorsData.majors)) {
            const option = document.createElement('option');
            option.value = majorId;
            option.textContent = majorInfo.name;
            select.appendChild(option);
        }
    }
    
    clearMajorForm() {
        document.getElementById('major-form').reset();
        document.getElementById('major-color').value = '#667eea';
        document.getElementById('major-preview').style.display = 'none';
    }
    
    clearCourseForm() {
        document.getElementById('course-form').reset();
        document.getElementById('course-credits').value = '3';
    }
    
    async saveData() {
        try {
            // In a real application, you would send this to a server
            // For now, we'll just log the data structure
            console.log('Updated majors data:', this.majorsData);
            console.log('Updated courses data:', this.coursesData);
            
            // You could implement actual file saving here using a backend service
            // For demonstration, we'll show what the data would look like
            this.showSuccess('Data updated successfully! (Note: In a real app, this would save to the server)');
        } catch (error) {
            console.error('Error saving data:', error);
            this.showError('Failed to save data');
        }
    }
    
    exportData() {
        const exportData = {
            majors: this.majorsData,
            courses: this.coursesData,
            config: this.config
        };
        
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'course-planner-data.json';
        link.click();
        
        this.showSuccess('Data exported successfully!');
    }
    
    async importData(file) {
        if (!file) return;
        
        try {
            const text = await file.text();
            const importedData = JSON.parse(text);
            
            if (importedData.majors && importedData.courses && importedData.config) {
                this.majorsData = importedData.majors;
                this.coursesData = importedData.courses;
                this.config = importedData.config;
                
                this.populateMajorsList();
                this.populateCourseMajorSelect();
                
                this.showSuccess('Data imported successfully!');
            } else {
                this.showError('Invalid data format');
            }
        } catch (error) {
            console.error('Error importing data:', error);
            this.showError('Failed to import data');
        }
    }
    
    showSuccess(message) {
        this.showMessage(message, 'success');
    }
    
    showError(message) {
        this.showMessage(message, 'error');
    }
    
    showMessage(message, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.position = 'fixed';
        messageDiv.style.top = '20px';
        messageDiv.style.right = '20px';
        messageDiv.style.zIndex = '9999';
        messageDiv.style.maxWidth = '400px';
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 5000);
    }
}

// Initialize admin when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    new CoursePlannerAdmin();
});
