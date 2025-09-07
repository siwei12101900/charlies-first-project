// DOM elements
const urlInput = document.getElementById('url-input');
const generateBtn = document.getElementById('generate-btn');
const outputSection = document.getElementById('output-section');
const qrCanvas = document.getElementById('qr-canvas');
const downloadBtn = document.getElementById('download-btn');
const clearBtn = document.getElementById('clear-btn');
const errorMessage = document.getElementById('error-message');

// QR code generation options
const qrOptions = {
    width: 300,
    height: 300,
    cellSize: 8,
    margin: 4
};

// Event listeners
generateBtn.addEventListener('click', generateQRCode);
urlInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateQRCode();
    }
});
downloadBtn.addEventListener('click', downloadQRCode);
clearBtn.addEventListener('click', clearAll);

// Generate QR code function
function generateQRCode() {
    const url = urlInput.value.trim();
    
    // Hide previous error message
    hideError();
    
    // Check if qrcode library is loaded
    if (typeof qrcode === 'undefined') {
        showError('QR Code library is still loading. Please wait a moment and try again.');
        return;
    }
    
    // Validate URL
    if (!isValidURL(url)) {
        showError('Please enter a valid URL (e.g., https://example.com)');
        return;
    }
    
    try {
        // Show loading state
        generateBtn.textContent = 'Generating...';
        generateBtn.disabled = true;
        
        // Generate QR code using qrcode-generator library
        const qr = qrcode(0, 'M');
        qr.addData(url);
        qr.make();
        
        // Set canvas size
        qrCanvas.width = qrOptions.width;
        qrCanvas.height = qrOptions.height;
        
        // Get canvas context
        const ctx = qrCanvas.getContext('2d');
        
        // Clear canvas
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, qrCanvas.width, qrCanvas.height);
        
        // Calculate cell size
        const cellSize = Math.floor((qrOptions.width - qrOptions.margin * 2) / qr.getModuleCount());
        const offset = Math.floor((qrOptions.width - cellSize * qr.getModuleCount()) / 2);
        
        // Draw QR code
        ctx.fillStyle = '#000000';
        for (let row = 0; row < qr.getModuleCount(); row++) {
            for (let col = 0; col < qr.getModuleCount(); col++) {
                if (qr.isDark(row, col)) {
                    ctx.fillRect(
                        offset + col * cellSize,
                        offset + row * cellSize,
                        cellSize,
                        cellSize
                    );
                }
            }
        }
        
        // Show output section
        outputSection.style.display = 'block';
        
        // Reset button
        generateBtn.textContent = 'Generate QR Code';
        generateBtn.disabled = false;
        
        // Scroll to QR code
        outputSection.scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error generating QR code:', error);
        showError('Failed to generate QR code. Please check your URL and try again.');
        
        // Reset button
        generateBtn.textContent = 'Generate QR Code';
        generateBtn.disabled = false;
    }
}

// Download QR code function
function downloadQRCode() {
    try {
        // Create download link
        const link = document.createElement('a');
        link.download = `qrcode-${Date.now()}.png`;
        link.href = qrCanvas.toDataURL();
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // Show success feedback
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = 'Downloaded!';
        downloadBtn.style.background = '#28a745';
        
        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.style.background = '';
        }, 2000);
        
    } catch (error) {
        console.error('Error downloading QR code:', error);
        showError('Failed to download QR code. Please try again.');
    }
}

// Clear all function
function clearAll() {
    urlInput.value = '';
    outputSection.style.display = 'none';
    hideError();
    
    // Clear canvas
    const ctx = qrCanvas.getContext('2d');
    ctx.clearRect(0, 0, qrCanvas.width, qrCanvas.height);
    
    // Focus on input
    urlInput.focus();
}

// URL validation function
function isValidURL(string) {
    try {
        const url = new URL(string);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch (_) {
        return false;
    }
}

// Show error message
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

// Hide error message
function hideError() {
    errorMessage.style.display = 'none';
}

// Auto-focus on input when page loads
window.addEventListener('load', () => {
    urlInput.focus();
    
    // Check if qrcode library loaded successfully
    if (typeof qrcode === 'undefined') {
        showError('Failed to load QR Code library. Please refresh the page and try again.');
    }
});

// Handle URL input validation in real-time
urlInput.addEventListener('input', () => {
    const url = urlInput.value.trim();
    
    if (url && !isValidURL(url)) {
        urlInput.style.borderColor = '#dc3545';
    } else {
        urlInput.style.borderColor = '#e1e5e9';
    }
});

// Add some example URLs for quick testing
const exampleUrls = [
    'https://www.google.com',
    'https://github.com',
    'https://www.wikipedia.org'
];

// Add example URLs as clickable suggestions (optional enhancement)
function addExampleUrls() {
    const exampleContainer = document.createElement('div');
    exampleContainer.className = 'example-urls';
    exampleContainer.innerHTML = `
        <p style="margin: 15px 0 10px 0; color: #666; font-size: 0.9rem;">Try these examples:</p>
        <div style="display: flex; gap: 10px; flex-wrap: wrap; justify-content: center;">
            ${exampleUrls.map(url => 
                `<button class="example-btn" data-url="${url}" style="
                    background: #f8f9fa; 
                    border: 1px solid #e1e5e9; 
                    border-radius: 6px; 
                    padding: 5px 10px; 
                    font-size: 0.8rem; 
                    cursor: pointer; 
                    color: #667eea;
                    transition: all 0.2s ease;
                ">${url}</button>`
            ).join('')}
        </div>
    `;
    
    // Insert after input group
    const inputGroup = document.querySelector('.input-group');
    inputGroup.appendChild(exampleContainer);
    
    // Add click handlers for example buttons
    exampleContainer.querySelectorAll('.example-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            urlInput.value = btn.dataset.url;
            urlInput.style.borderColor = '#e1e5e9';
            generateQRCode();
        });
        
        btn.addEventListener('mouseenter', () => {
            btn.style.background = '#667eea';
            btn.style.color = 'white';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.background = '#f8f9fa';
            btn.style.color = '#667eea';
        });
    });
}

// Initialize example URLs
addExampleUrls();

// Debug function to test QR code generation
function testQRCodeGeneration() {
    console.log('qrcode library available:', typeof qrcode !== 'undefined');
    if (typeof qrcode !== 'undefined') {
        console.log('qrcode library loaded successfully');
    }
}

// Test on page load
window.addEventListener('load', () => {
    setTimeout(testQRCodeGeneration, 1000);
});
