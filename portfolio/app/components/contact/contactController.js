angular.module('portfolioApp')
.controller('ContactController', ['$scope', '$http', function($scope, $http) {
    $scope.formData = {
        name: '',
        email: '',
        message: ''
    };
    
    $scope.submitStatus = {
        success: false,
        error: false,
        message: ''
    };

    $scope.submitForm = function() {
        // Reset status
        $scope.submitStatus = {
            success: false,
            error: false,
            message: ''
        };

        // Basic validation
        if (!$scope.formData.name || !$scope.formData.email || !$scope.formData.message) {
            $scope.submitStatus.error = true;
            $scope.submitStatus.message = 'Please fill in all fields';
            return;
        }

        // Frontend-only: simulate sending the message locally (no backend)
        // This avoids any network calls. Replace with $http.post(...) if you later add a backend.
        console.log('Simulated contact send (frontend-only):', $scope.formData);
        // Simulate success
        $scope.submitStatus.success = true;
        $scope.submitStatus.message = 'Message simulated locally — no backend configured.';
        // Clear form
        $scope.formData = {
            name: '',
            email: '',
            message: ''
        };
    };
}]);