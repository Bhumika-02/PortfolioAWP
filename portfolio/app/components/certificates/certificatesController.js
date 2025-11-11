angular.module('portfolioApp')
.controller('CertificatesController', ['$scope', function($scope) {
    $scope.title = 'Certifications';
    $scope.description = 'Professional training and continuous learning.';
    $scope.certificates = [
        { title: 'Red Hat Application Development', org: 'Red Hat', date: 'July 16, 2025', link: 'images/CourseAttendance20250716-27-whtgr9 (1)_page-0001.jpg' },
        { title: 'Blockchain', org: 'e University at Buffalo Computer Science and Engineering', date: 'Jul 29, 2025', link: 'images/blockchain_page-0001.jpg' },
        { title: 'Software Engineering', org: 'The Hong Kong University of Science and Technology', date: 'Jul 29, 2025', link: 'images/SE CERTI_page-0001.jpg' }
    ];
}]);