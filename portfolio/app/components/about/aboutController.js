angular.module('portfolioApp')
.controller('AboutController', ['$scope', function($scope) {
    $scope.profile = {
        name: 'Bhumika Gurjar',
        role: '3rd Year Engineering Student',
        description: "Hey there! I'm Bhumi, a curious mind exploring the intersection of AI, Blockchain, and Cloud Computing. I love building smart systems, learning new technologies, and turning ideas into meaningful solutions. With a blend of creativity, logic, and ambition — I'm on a mission to engineer innovations that make a real difference."
    };
}]);