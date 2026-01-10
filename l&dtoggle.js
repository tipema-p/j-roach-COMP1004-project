// Check if dark mode preference is stored in localStorage
if (localStorage.getItem('theme') === 'dark')
{
 document.body.classList.add('dark-mode');
}
document.getElementById('themeToggle').addEventListener('click', function() {
 document.body.classList.toggle('dark-mode');
 // Save the user's theme preference to localStorage
 if (document.body.classList.contains('dark-mode'))
 {
 localStorage.setItem('theme', 'dark');
 }
 else
 {
 localStorage.setItem('theme', 'light');
 }
});