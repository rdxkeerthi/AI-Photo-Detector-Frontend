import { db, auth } from './firebase-config.js';
import { ref, push, set, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Free ImgBB API key (you can get your own at https://api.imgbb.com/)
const IMGBB_API_KEY = 'e23ed2472e6345503ff2fa3b9b11df21';

let selectedFiles = [];
let currentUser = null;

// Check if user is logged in
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // Not logged in, redirect to login page
        window.location.href = 'user-login.html';
    } else {
        currentUser = user;
        // Pre-fill user information
        document.getElementById('victimName').value = user.displayName || '';
        document.getElementById('victimEmail').value = user.email || '';
        
        // Make these fields readonly
        document.getElementById('victimName').readOnly = true;
        document.getElementById('victimEmail').readOnly = true;
    }
});

// Helper function to convert file to base64
function fileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Handle file selection
document.getElementById('photoUpload').addEventListener('change', handleFileSelect);

function handleFileSelect(e) {
    const files = Array.from(e.target.files);
    files.forEach(file => {
        if (file.size > 10 * 1024 * 1024) {
            alert(`File ${file.name} is too large. Maximum size is 10MB.`);
            return;
        }
        selectedFiles.push(file);
    });
    displayPreview();
}

function displayPreview() {
    const preview = document.getElementById('photoPreview');
    preview.innerHTML = '';
    
    selectedFiles.forEach((file, index) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const div = document.createElement('div');
            div.className = 'image-preview relative bg-gray-100 rounded-lg overflow-hidden h-32';
            div.innerHTML = `
                <img src="${e.target.result}" alt="Preview" class="w-full h-full object-cover">
                <button type="button" onclick="removeImage(${index})" class="remove-btn">
                    <i class="fas fa-times"></i>
                </button>
            `;
            preview.appendChild(div);
        };
        reader.readAsDataURL(file);
    });
}

window.removeImage = function(index) {
    selectedFiles.splice(index, 1);
    displayPreview();
};

// Drag and drop functionality
const uploadArea = document.querySelector('.border-dashed');
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    uploadArea.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

['dragenter', 'dragover'].forEach(eventName => {
    uploadArea.addEventListener(eventName, () => {
        uploadArea.classList.add('drag-over');
    }, false);
});

['dragleave', 'drop'].forEach(eventName => {
    uploadArea.addEventListener(eventName, () => {
        uploadArea.classList.remove('drag-over');
    }, false);
});

uploadArea.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = Array.from(dt.files);
    files.forEach(file => {
        if (file.type.startsWith('image/') && file.size <= 10 * 1024 * 1024) {
            selectedFiles.push(file);
        }
    });
    displayPreview();
}, false);

// Form submission
document.getElementById('reportForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Submitting...';

    if (!selectedFiles.length) {
        alert('Please upload at least one image as evidence before submitting.');
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Submit Report';
        return;
    }

    try {
        // Upload images to ImgBB (Free image hosting)
        const imageUrls = [];
        let fallbackUploads = 0;
        for (let i = 0; i < selectedFiles.length; i++) {
            const file = selectedFiles[i];
            
            // Convert to base64
            const base64 = await fileToBase64(file);
            
            // Upload to ImgBB
            const formData = new FormData();
            formData.append('image', base64.split(',')[1]); // Remove data:image/...;base64, prefix
            
            try {
                const response = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, {
                    method: 'POST',
                    body: formData
                });
                
                const data = await response.json();
                if (data.success) {
                    imageUrls.push(data.data.url);
                } else {
                    console.error('Image upload failed:', data);
                    imageUrls.push(base64);
                    fallbackUploads++;
                }
            } catch (uploadError) {
                console.error('Error uploading image:', uploadError);
                imageUrls.push(base64);
                fallbackUploads++;
            }
        }

        if (!imageUrls.length) {
            throw new Error('No images were uploaded successfully.');
        }
        
        // Get current user info if logged in
        const currentUser = auth.currentUser;
        const userEmail = currentUser ? currentUser.email : document.getElementById('victimEmail').value;
        const userName = currentUser ? currentUser.displayName : document.getElementById('victimName').value;
        
        // Collect form data
        const reportData = {
            victimName: document.getElementById('victimName').value,
            victimPhone: document.getElementById('victimPhone').value,
            victimEmail: document.getElementById('victimEmail').value,
            blackmailerName: document.getElementById('blackmailerName').value || 'Not provided',
            blackmailerPhone: document.getElementById('blackmailerPhone').value || 'Not provided',
            blackmailerInsta: document.getElementById('blackmailerInsta').value || 'Not provided',
            blackmailerEmail: document.getElementById('blackmailerEmail').value || 'Not provided',
            blackmailerSocial: document.getElementById('blackmailerSocial').value || 'Not provided',
            incidentDate: document.getElementById('incidentDate').value || 'Not provided',
            caseDescription: document.getElementById('caseDescription').value,
            amountDemanded: document.getElementById('amountDemanded').value || 'Not provided',
            policeContacted: document.getElementById('policeContacted').value || 'Not selected',
            imageUrls: imageUrls,
            imageCount: imageUrls.length,
            status: 'pending',
            userEmail: userEmail,
            userName: userName,
            isAuthenticated: currentUser ? true : false,
            userId: currentUser ? currentUser.uid : null,
            createdAt: Date.now(),
            uploadFallbackCount: fallbackUploads
        };
        
        // Save to Realtime Database
        const reportsRef = ref(db, 'reports');
        const newReportRef = push(reportsRef);
        await set(newReportRef, reportData);
        
        // Show success modal
        document.getElementById('caseId').textContent = newReportRef.key.substring(0, 8).toUpperCase();
        document.getElementById('successModal').classList.remove('hidden');
        
        // Reset form
        document.getElementById('reportForm').reset();
        selectedFiles = [];
        displayPreview();
        
    } catch (error) {
        console.error('Error submitting report:', error);
        alert('Error submitting report. Please ensure your images are valid and try again.');
    } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = '<i class="fas fa-paper-plane mr-2"></i>Submit Report';
    }
});

window.closeModal = function() {
    document.getElementById('successModal').classList.add('hidden');
    window.location.href = 'index.html';
};
