// Service Worker for Website Cloner Extension

// Initialize extension on install
chrome.runtime.onInstalled.addListener((details) => {
    if (details.reason === 'install') {
        console.log('Website Cloner extension installed successfully!');
        // Open options page or welcome page if needed
        // chrome.tabs.create({ url: 'welcome.html' });
    }
});

// Handle messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'download') {
        // Handle file download requests
        handleDownload(request.data, request.filename).then(downloadId => {
            sendResponse({ success: true, downloadId });
        }).catch(error => {
            sendResponse({ success: false, error: error.message });
        });

        // Indicate we'll respond asynchronously
        return true;
    }
});

async function handleDownload(data, filename) {
    return new Promise((resolve, reject) => {
        const blob = new Blob([data], { type: 'application/octet-stream' });
        const url = URL.createObjectURL(blob);

        chrome.downloads.download({
            url: url,
            filename: filename,
            saveAs: false
        }, (downloadId) => {
            if (chrome.runtime.lastError) {
                reject(chrome.runtime.lastError);
            } else {
                // Clean up the URL after a delay
                setTimeout(() => URL.revokeObjectURL(url), 60000);
                resolve(downloadId);
            }
        });
    });
}

// Listen for tab updates to show/hide icon or perform checks
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete') {
        // Tab loaded completely - extension is ready
        console.log('Page loaded:', tab.url);
    }
});

// Store extracted data temporarily
let tempData = {};

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'storeData') {
        tempData[sender.tab.id] = request.data;
        sendResponse({ success: true });
    } else if (request.action === 'retrieveData') {
        const data = tempData[sender.tab.id];
        delete tempData[sender.tab.id];
        sendResponse({ success: true, data });
    }
});

