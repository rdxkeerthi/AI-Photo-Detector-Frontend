import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { ref, onValue, get, query, orderByChild, equalTo } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

let currentUser = null;

// Check authentication
onAuthStateChanged(auth, (user) => {
    if (!user) {
        // Not signed in, redirect to login
        window.location.href = 'user-login.html';
    } else {
        currentUser = user;
        displayUserInfo(user);
        loadUserReports(user.email);
    }
});

// Display user info
function displayUserInfo(user) {
    document.getElementById('userName').textContent = user.displayName || 'User';
    document.getElementById('userPhoto').src = user.photoURL || 'https://via.placeholder.com/40';
}

// Logout function
window.logout = async function() {
    try {
        await signOut(auth);
        localStorage.clear();
        window.location.href = 'index.html';
    } catch (error) {
        console.error('Logout error:', error);
        alert('Failed to logout. Please try again.');
    }
};

// Load user's reports
function loadUserReports(userEmail) {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noReports = document.getElementById('noReports');
    const reportsContainer = document.getElementById('reportsContainer');
    
    const reportsRef = ref(db, 'reports');
    
    onValue(reportsRef, (snapshot) => {
        loadingSpinner.classList.add('hidden');
        reportsContainer.innerHTML = '';
        
        if (!snapshot.exists()) {
            noReports.classList.remove('hidden');
            return;
        }
        
        const userReports = [];
        snapshot.forEach((childSnapshot) => {
            const data = childSnapshot.val();
            if (data.userEmail === userEmail || data.victimEmail === userEmail) {
                userReports.push({
                    id: childSnapshot.key,
                    data: data
                });
            }
        });
        
        if (userReports.length === 0) {
            noReports.classList.remove('hidden');
            return;
        }
        
        // Sort by createdAt descending
        userReports.sort((a, b) => (b.data.createdAt || 0) - (a.data.createdAt || 0));
        
        let totalReports = 0;
        let pendingReports = 0;
        let resolvedReports = 0;
        
        userReports.forEach(report => {
            totalReports++;
            
            if (report.data.status === 'pending') {
                pendingReports++;
            } else if (report.data.status === 'resolved') {
                resolvedReports++;
            }
            
            const reportCard = createReportCard(report.id, report.data);
            reportsContainer.appendChild(reportCard);
        });
        
        // Update stats
        document.getElementById('totalReports').textContent = totalReports;
        document.getElementById('pendingReports').textContent = pendingReports;
        document.getElementById('resolvedReports').textContent = resolvedReports;
        
    }, (error) => {
        console.error('Error loading reports:', error);
        loadingSpinner.innerHTML = '<p class="text-red-600">Error loading reports. Please refresh the page.</p>';
    });
}

// Create report card
function createReportCard(id, data) {
    const div = document.createElement('div');
    div.className = 'border border-gray-200 rounded-xl p-6 hover:shadow-lg transition modern-card';
    
    const date = data.createdAt ? new Date(data.createdAt).toLocaleDateString() : 'N/A';
    const time = data.createdAt ? new Date(data.createdAt).toLocaleTimeString() : '';
    
    let statusColor = 'yellow';
    let statusIcon = 'clock';
    let statusText = 'PENDING';
    
    if (data.status === 'resolved') {
        statusColor = 'green';
        statusIcon = 'check-circle';
        statusText = 'RESOLVED';
    } else if (data.status === 'in-progress') {
        statusColor = 'blue';
        statusIcon = 'spinner';
        statusText = 'IN PROGRESS';
    }
    
    div.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <div>
                <h3 class="text-xl font-bold text-gray-900 mb-1">
                    Case #${id.substring(0, 8).toUpperCase()}
                </h3>
                <p class="text-sm text-gray-500">
                    <i class="fas fa-calendar mr-1"></i>${date} at ${time}
                </p>
            </div>
            <span class="bg-${statusColor}-100 text-${statusColor}-800 px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                <i class="fas fa-${statusIcon} mr-1"></i>${statusText}
            </span>
        </div>
        
        <div class="bg-gray-50 p-4 rounded-lg mb-4">
            <p class="text-sm text-gray-700 line-clamp-3">${data.caseDescription}</p>
        </div>
        
        <div class="grid md:grid-cols-2 gap-4 mb-4">
            <div class="text-sm">
                <p class="text-gray-600">
                    <i class="fas fa-images mr-2 text-indigo-600"></i>
                    <strong>Images:</strong> ${data.imageCount || 0}
                </p>
            </div>
            <div class="text-sm">
                <p class="text-gray-600">
                    <i class="fas fa-user-secret mr-2 text-red-600"></i>
                    <strong>Blackmailer:</strong> ${data.blackmailerName || 'Not provided'}
                </p>
            </div>
        </div>
        
        <div class="flex space-x-3">
            <button onclick="viewDetails('${id}')" class="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold">
                <i class="fas fa-eye mr-2"></i>View Details
            </button>
        </div>
    `;
    
    return div;
}

// View report details
window.viewDetails = async function(reportId) {
    const modal = document.getElementById('detailModal');
    const modalContent = document.getElementById('modalContent');
    
    try {
        const reportRef = ref(db, `reports/${reportId}`);
        const snapshot = await get(reportRef);
        
        if (!snapshot.exists()) {
            alert('Report not found');
            return;
        }
        
        const reportData = snapshot.val();
        const date = reportData.createdAt ? new Date(reportData.createdAt).toLocaleString() : 'N/A';
        
        modalContent.innerHTML = `
            <div class="space-y-6">
                <div class="bg-indigo-50 p-4 rounded-lg">
                    <p class="text-sm text-gray-600 mb-1">Case ID</p>
                    <p class="text-lg font-mono font-bold text-indigo-600">${reportId.substring(0, 12).toUpperCase()}</p>
                </div>
                
                <div class="bg-blue-50 border-l-4 border-blue-600 p-4">
                    <p class="text-blue-900 font-semibold mb-2">
                        <i class="fas fa-robot mr-2"></i>AI Analysis Status
                    </p>
                    <p class="text-blue-800 text-sm">
                        Our AI system is analyzing your case. You will be contacted with updates soon.
                    </p>
                </div>
                
                <div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                        <i class="fas fa-info-circle mr-2 text-indigo-600"></i>Case Information
                    </h3>
                    <div class="space-y-2">
                        <p class="text-sm"><strong>Submitted:</strong> ${date}</p>
                        <p class="text-sm"><strong>Status:</strong> ${reportData.status || 'pending'}</p>
                        <p class="text-sm"><strong>Images Uploaded:</strong> ${reportData.imageCount || 0}</p>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                        <i class="fas fa-file-alt mr-2 text-yellow-600"></i>Case Description
                    </h3>
                    <div class="bg-gray-50 p-4 rounded">
                        <p class="text-sm text-gray-700">${reportData.caseDescription}</p>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                        <i class="fas fa-images mr-2 text-purple-600"></i>Uploaded Evidence (${reportData.imageCount || 0})
                    </h3>
                    ${Array.isArray(reportData.imageUrls) && reportData.imageUrls.length ? `
                    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                        ${reportData.imageUrls.map((url, index) => {
                            const safeUrl = url.startsWith('http') ? url : `data:image/jpeg;base64,${url.replace(/^data:image\/[^;]+;base64,/, '')}`;
                            return `
                            <div class="relative group">
                                <img src="${safeUrl}" alt="Evidence ${index + 1}" 
                                    class="w-full h-32 object-cover rounded-lg cursor-pointer hover:opacity-75 transition"
                                    onclick="window.open('${safeUrl}', '_blank')">
                                <div class="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition rounded-lg flex items-center justify-center">
                                    <i class="fas fa-search-plus text-white opacity-0 group-hover:opacity-100 text-2xl"></i>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>` : `
                    <div class="bg-gray-50 border border-dashed border-gray-300 rounded-lg p-6 text-center">
                        <i class="fas fa-image-slash text-3xl text-gray-400 mb-2"></i>
                        <p class="text-sm text-gray-500">No images were uploaded with this report.</p>
                    </div>`}
                </div>
                
                <div class="bg-green-50 border-l-4 border-green-600 p-4">
                    <p class="text-green-900 text-sm">
                        <i class="fas fa-shield-alt mr-2"></i>
                        Your information is secure and confidential. Only authorized personnel can access your report.
                    </p>
                </div>
            </div>
        `;
        
        modal.classList.remove('hidden');
        
    } catch (error) {
        console.error('Error loading report details:', error);
        alert('Error loading report details');
    }
};

window.closeDetailModal = function() {
    document.getElementById('detailModal').classList.add('hidden');
};

// Close modal when clicking outside
document.getElementById('detailModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeDetailModal();
    }
});

// Close modal with ESC key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeDetailModal();
    }
});
