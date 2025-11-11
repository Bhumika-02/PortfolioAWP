angular.module('portfolioApp')
.controller('EducationController', ['$scope', function($scope) {
    $scope.educationTitle = 'Educational Background';
    $scope.educationIntro = 'My academic journey and qualifications.';
    $scope.items = [
        { period: '2024 - 2027', degree: 'Bachelor of Technology in Computer Science', institute: 'Pimpri Chinchwad University (PCU)', notes: 'Specialization in Software Engineering.' },
        { period: '2020 - 2022', degree: 'High School(Science Stream)', institute: "St. John's Higher Secondary School", notes: 'Achieved 95% overall score. Active participation in Coding Club and Science Fair.' }
    ];
}]);