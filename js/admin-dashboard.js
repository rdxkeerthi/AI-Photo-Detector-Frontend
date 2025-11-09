import { auth, db } from './firebase-config.js';
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { ref, onValue, get } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

// Check authentication
onAuthStateChanged(auth, (user) => {
    if (!user) {
        window.location.href = 'admin-login.html';
    } else {
        document.getElementById('adminEmailDisplay').textContent = user.email;
        loadReports();
    }
});

// Logout function
window.logout = async function() {
    try {
        await signOut(auth);
        window.location.href = 'admin-login.html';
    } catch (error) {
        console.error('Logout error:', error);
    }
};

// Load all reports
function loadReports() {
    const loadingSpinner = document.getElementById('loadingSpinner');
    const noReports = document.getElementById('noReports');
    const reportsContainer = document.getElementById('reportsContainer');
    
    console.log('Loading reports from Realtime Database...');
    const reportsRef = ref(db, 'reports');
    
    onValue(reportsRef, (snapshot) => {
        console.log('Snapshot received:', snapshot.exists());
        loadingSpinner.classList.add('hidden');
        reportsContainer.innerHTML = '';
        
        if (!snapshot.exists()) {
            console.log('No reports found in database');
            noReports.classList.remove('hidden');
            return;
        }
        
        console.log('Reports found! Processing...');
        
        const reports = [];
        snapshot.forEach((childSnapshot) => {
            reports.push({
                id: childSnapshot.key,
                data: childSnapshot.val()
            });
        });
        
        // Sort by createdAt descending
        reports.sort((a, b) => (b.data.createdAt || 0) - (a.data.createdAt || 0));
        
        let totalReports = 0;
        let pendingCases = 0;
        let totalImages = 0;
        
        reports.forEach(report => {
            totalReports++;
            if (report.data.status === 'pending') pendingCases++;
            totalImages += report.data.imageCount || 0;
            
            const reportCard = createReportCard(report.id, report.data);
            reportsContainer.appendChild(reportCard);
        });
        
        // Update stats
        document.getElementById('totalReports').textContent = totalReports;
        document.getElementById('pendingCases').textContent = pendingCases;
        document.getElementById('totalImages').textContent = totalImages;
        
    }, (error) => {
        console.error('Error loading reports:', error);
        loadingSpinner.innerHTML = '<p class="text-red-600">Error loading reports. Please check console.</p>';
    });
}

// Create report card
function createReportCard(id, data) {
    const div = document.createElement('div');
    div.className = 'border border-gray-200 rounded-lg p-6 hover:shadow-lg transition';
    
    const date = data.createdAt ? new Date(data.createdAt).toLocaleDateString() : 'N/A';
    const statusColor = data.status === 'pending' ? 'yellow' : 'green';
    
    div.innerHTML = `
        <div class="flex justify-between items-start mb-4">
            <div>
                <h3 class="text-xl font-bold text-gray-900 mb-1">
                    <i class="fas fa-user mr-2 text-indigo-600"></i>${data.victimName}
                </h3>
                <p class="text-sm text-gray-500">
                    <i class="fas fa-calendar mr-1"></i>Submitted: ${date}
                </p>
            </div>
            <span class="bg-${statusColor}-100 text-${statusColor}-800 px-3 py-1 rounded-full text-sm font-semibold">
                ${data.status.toUpperCase()}
            </span>
        </div>
        
        <div class="grid md:grid-cols-2 gap-4 mb-4">
            <div>
                <p class="text-sm text-gray-600">
                    <i class="fas fa-phone mr-2"></i><strong>Phone:</strong> ${data.victimPhone}
                </p>
                <p class="text-sm text-gray-600">
                    <i class="fas fa-envelope mr-2"></i><strong>Email:</strong> ${data.victimEmail}
                </p>
            </div>
            <div>
                <p class="text-sm text-gray-600">
                    <i class="fas fa-images mr-2"></i><strong>Images:</strong> ${data.imageCount || 0}
                </p>
                <p class="text-sm text-gray-600">
                    <i class="fas fa-user-secret mr-2"></i><strong>Blackmailer:</strong> ${data.blackmailerName}
                </p>
            </div>
        </div>
        
        <div class="bg-gray-50 p-3 rounded mb-4">
            <p class="text-sm text-gray-700 line-clamp-2">${data.caseDescription}</p>
        </div>
        
        <button onclick="viewDetails('${id}')" class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
            <i class="fas fa-eye mr-2"></i>View Full Details
        </button>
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
                
                <div class="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                            <i class="fas fa-user mr-2 text-indigo-600"></i>Victim Information
                        </h3>
                        <div class="space-y-2">
                            <p class="text-sm"><strong>Name:</strong> ${reportData.victimName}</p>
                            <p class="text-sm"><strong>Phone:</strong> ${reportData.victimPhone}</p>
                            <p class="text-sm"><strong>Email:</strong> ${reportData.victimEmail}</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                            <i class="fas fa-user-secret mr-2 text-red-600"></i>Blackmailer Information
                        </h3>
                        <div class="space-y-2">
                            <p class="text-sm"><strong>Name:</strong> ${reportData.blackmailerName}</p>
                            <p class="text-sm"><strong>Phone:</strong> ${reportData.blackmailerPhone}</p>
                            <p class="text-sm"><strong>Email:</strong> ${reportData.blackmailerEmail}</p>
                            <p class="text-sm"><strong>Instagram:</strong> ${reportData.blackmailerInsta}</p>
                            <p class="text-sm"><strong>Other Social:</strong> ${reportData.blackmailerSocial}</p>
                        </div>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                        <i class="fas fa-info-circle mr-2 text-yellow-600"></i>Case Details
                    </h3>
                    <div class="space-y-2">
                        <p class="text-sm"><strong>Incident Date:</strong> ${reportData.incidentDate}</p>
                        <p class="text-sm"><strong>Amount Demanded:</strong> ${reportData.amountDemanded}</p>
                        <p class="text-sm"><strong>Police Contacted:</strong> ${reportData.policeContacted}</p>
                        <p class="text-sm"><strong>Submitted:</strong> ${date}</p>
                    </div>
                    <div class="mt-4 bg-gray-50 p-4 rounded">
                        <p class="text-sm font-semibold mb-2">Description:</p>
                        <p class="text-sm text-gray-700">${reportData.caseDescription}</p>
                    </div>
                </div>
                
                <div>
                    <h3 class="text-lg font-bold text-gray-900 mb-3 border-b pb-2">
                        <i class="fas fa-images mr-2 text-purple-600"></i>Uploaded Images (${reportData.imageCount || 0})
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
