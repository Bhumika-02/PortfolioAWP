angular.module('portfolioApp')
.controller('SkillsController', ['$scope', function($scope) {
    $scope.skillsTitle = 'Technical Skills';
    // Example skill groups (could be expanded later)
    $scope.skillGroups = [
        { title: 'Frontend', items: ['React, Vue.js', 'JavaScript (ES6+), TypeScript', 'HTML5, CSS3, Tailwind CSS', 'Responsive Design'] },
        { title: 'Backend', items: ['Node.js, Express', 'Python, Django/Flask'] },
        { title: 'Database', items: ['MongoDB (NoSQL)', 'PostgreSQL, MySQL (SQL)'] },
        { title: 'Tools & DevOps', items: ['Git, GitHub/GitLab', 'Docker, Kubernetes Basics'] }
    ];
}]);