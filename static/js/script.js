document.addEventListener('DOMContentLoaded', function() {
    const uploadForm = document.getElementById('uploadForm');
    const imageInput = document.getElementById('imageInput');
    const imagePreview = document.getElementById('imagePreview');
    const previewSection = document.getElementById('previewSection');
    const resultSection = document.getElementById('resultSection');
    const captionDisplay = document.getElementById('captionDisplay');
    const saveBtn = document.getElementById('saveBtn');
    const historyList = document.getElementById('historyList');
    const clearHistory = document.getElementById('clearHistory');
    const historyToggle = document.getElementById('historyToggle');
    const historySidebar = document.getElementById('historySidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Navigation functionality
    function showSection(sectionId) {
        // Hide all sections first
        sections.forEach(section => {
            section.classList.remove('active');
            section.style.display = 'none';
        });
        
        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        
        // Show the selected section and add active class
        const selectedSection = document.getElementById(`${sectionId}-section`);
        selectedSection.classList.add('active');
        selectedSection.style.display = 'block';
        
        // Add active class to the clicked nav link
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            if (section) {
                showSection(section);
            }
        });
    });

    // Footer navigation
    const footerLinks = document.querySelectorAll('.footer-section a[data-section]');
    footerLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.getAttribute('data-section');
            showSection(section);
        });
    });

    // History sidebar toggle
    historyToggle.addEventListener('click', function() {
        historySidebar.classList.toggle('active');
    });

    // Clear history
    clearHistory.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all history?')) {
            localStorage.removeItem('captionHistory');
            updateHistoryList();
        }
    });

    // Close history sidebar when clicking outside
    document.addEventListener('click', function(e) {
        if (historySidebar.classList.contains('active') && 
            !historySidebar.contains(e.target) && 
            !historyToggle.contains(e.target)) {
            historySidebar.classList.remove('active');
        }
    });

    // Image preview functionality
    imageInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                imagePreview.innerHTML = `<img src="${e.target.result}" alt="Uploaded Image">`;
                previewSection.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    // Upload form submission
    uploadForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const file = imageInput.files[0];
        if (!file) {
            alert('Please select an image first.');
            return;
        }

        const formData = new FormData();
        formData.append('image', file);

        // Show loading state
        const uploadBtn = document.querySelector('.upload-btn');
        const originalText = uploadBtn.innerHTML;
        uploadBtn.innerHTML = '<i class="fas fa-spinner loading"></i> Generating...';
        uploadBtn.disabled = true;

        try {
            // Upload the image
            const response = await fetch('/upload', {
                method: 'POST',
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                const filename = data.filename;

                // Generate caption
                const captionResponse = await fetch('/predict', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ filename: filename })
                });

                if (captionResponse.ok) {
                    const captionData = await captionResponse.json();
                    captionDisplay.textContent = captionData.caption;
                    resultSection.style.display = 'block';

                    // Save to local storage
                    saveToLocalStorage(filename, captionData.caption);
                } else {
                    captionDisplay.textContent = 'Error generating caption. Please try again.';
                }
            } else {
                alert('Error uploading image. Please try again.');
            }
        } catch (error) {
            console.error('Error:', error);
            captionDisplay.textContent = 'An error occurred. Please try again.';
        } finally {
            // Reset button state
            uploadBtn.innerHTML = originalText;
            uploadBtn.disabled = false;
        }
    });

    // Save caption to history
    saveBtn.addEventListener('click', function() {
        const caption = captionDisplay.textContent;
        if (caption && caption !== '') {
            const filename = `saved_${Date.now()}.jpg`;
            saveToLocalStorage(filename, caption);
            alert('Caption saved to history!');
        }
    });

    function saveToLocalStorage(filename, caption) {
        const history = JSON.parse(localStorage.getItem('captionHistory')) || [];
        const historyItem = {
            id: Date.now(),
            filename: filename,
            caption: caption,
            timestamp: new Date().toLocaleString()
        };
        history.unshift(historyItem); // Add to beginning of array
        localStorage.setItem('captionHistory', JSON.stringify(history));
        updateHistoryList();
    }

    function updateHistoryList() {
        const history = JSON.parse(localStorage.getItem('captionHistory')) || [];
        historyList.innerHTML = '';
        
        if (history.length === 0) {
            historyList.innerHTML = '<div class="history-item"><div class="history-preview">No history yet. Generate some captions first!</div></div>';
            return;
        }

        history.forEach(item => {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="history-preview">${item.caption}</div>
                <div class="history-time">${item.timestamp}</div>
            `;
            historyList.appendChild(historyItem);
        });
    }

    // Load history on page load
    updateHistoryList();
});
