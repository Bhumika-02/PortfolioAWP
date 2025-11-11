angular.module('portfolioApp', ['ngAnimate', 'ngRoute'])
.config(['$routeProvider', function($routeProvider) {
    $routeProvider
        .when('/', {
            templateUrl: 'app/components/about/about.html',
            controller: 'AboutController'
        })
        .when('/skills', {
            templateUrl: 'app/components/skills/skills.html',
            controller: 'SkillsController'
        })
        .when('/education', {
            templateUrl: 'app/components/education/education.html',
            controller: 'EducationController'
        })
        .when('/certificates', {
            templateUrl: 'app/components/certificates/certificates.html',
            controller: 'CertificatesController'
        })
        .when('/hobbies', {
            templateUrl: 'app/components/hobbies/hobbies.html',
            controller: 'HobbiesController'
        })
        .when('/contact', {
            templateUrl: 'app/components/contact/contact.html',
            controller: 'ContactController'
        })
        .otherwise({ redirectTo: '/' });
}]);