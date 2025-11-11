angular.module('portfolioApp')
.controller('HeaderController', ['$scope', '$location', function($scope, $location) {
    $scope.isActive = function(route) {
        return route === $location.path();
    };

    $scope.toggleMobileMenu = function() {
        $scope.isMobileMenuOpen = !$scope.isMobileMenuOpen;
    };

    $scope.closeMobileMenu = function() {
        $scope.isMobileMenuOpen = false;
    };
}]);