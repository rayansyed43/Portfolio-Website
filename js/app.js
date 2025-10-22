document.addEventListener('DOMContentLoaded', function() {
    const showMoreButton = document.getElementById('showMoreProjectsBtn');
    const projectList = document.querySelector('.project-list');
    const projectItems = document.querySelectorAll('.project');
  
    let isExpanded = false;
  
    // Initially hide the 4th project
    projectItems[3].style.display = 'none';
  
    showMoreButton.addEventListener('click', function() {
      if (!isExpanded) {
        // Show the 4th project
        projectItems[3].style.display = 'block';
        showMoreButton.textContent = 'Show Less Projects';
      } else {
        // Hide the 4th project
        projectItems[3].style.display = 'none';
        showMoreButton.textContent = 'Show More Projects';
      }
  
      // Toggle the flag
      isExpanded = !isExpanded;
    });
  });