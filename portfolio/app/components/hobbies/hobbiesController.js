angular.module('portfolioApp')
.controller('HobbiesController', ['$scope', function($scope) {
    $scope.title = "My Hobbies & Interests";
    $scope.description = "What I do when I'm not coding.";
    $scope.hobbies = [
        { title: 'Landscape Photography', img: 'https://placehold.co/600x400/10b981/ffffff?text=Photography', alt: 'Hobby: Landscape Photography', text: 'Capturing the beauty of nature and urban landscapes helps me see the world from different perspectives.' },
        { title: 'Mountain Hiking', img: 'https://placehold.co/600x400/4f46e5/ffffff?text=Hiking', alt: 'Hobby: Mountain Hiking', text: 'I enjoy challenging myself with long treks, clearing my mind, and enjoying the great outdoors.' },
        { title: 'Reading', img: 'https://placehold.co/600x400/f59e0b/ffffff?text=Reading', alt: 'Hobby: Reading', text: 'Exploring complex narratives and speculative technologies in classic and modern sci-fi novels.' }
    ];
}]);