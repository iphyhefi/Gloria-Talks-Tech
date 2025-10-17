// Dark/Light Mode Toggle
const toggleSwitch = document.querySelector('#checkbox');

function switchTheme(e) {
    if (e.target.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }    
}

// Event Listener for the toggle switch
toggleSwitch.addEventListener('change', switchTheme, false);

// Check local storage for theme preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (currentTheme === 'dark') {
        toggleSwitch.checked = true;
    }
}

// Simple form submission handler (for demonstration - you'll need a backend for real functionality)
document.querySelector('.lead-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you! In a real implementation, this would connect to an email service. Redirecting you to your Crash Course...');
    // Here you would typically redirect to a thank you page or the download link.
});