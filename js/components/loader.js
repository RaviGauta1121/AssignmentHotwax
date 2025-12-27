// Loader component for better UX
export const showLoader = (containerId = 'loader') => {
    const loader = document.getElementById(containerId);
    if (loader) {
        loader.classList.remove('hidden');
    }
};

export const hideLoader = (containerId = 'loader') => {
    const loader = document.getElementById(containerId);
    if (loader) {
        loader.classList.add('hidden');
    }
};

export const createLoader = () => {
    return `
        <div id="loader" class="loader hidden">
            <div class="spinner"></div>
            <p>Loading products...</p>
        </div>
    `;
};

// Toast notification component
export const showToast = (message, type = 'success') => {
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
        existingToast.remove();
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
