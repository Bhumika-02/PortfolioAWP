angular.module('portfolioApp')
.service('NotificationService', ['$timeout', function($timeout) {
    var notification = {
        show: false,
        message: '',
        type: '', // 'success' or 'error'
        timeout: null
    };

    return {
        getNotification: function() {
            return notification;
        },
        showNotification: function(message, type) {
            // Clear any existing timeout
            if (notification.timeout) {
                $timeout.cancel(notification.timeout);
            }

            // Show new notification
            notification.show = true;
            notification.message = message;
            notification.type = type;

            // Auto-hide after 5 seconds
            notification.timeout = $timeout(function() {
                notification.show = false;
            }, 5000);
        },
        hideNotification: function() {
            notification.show = false;
        }
    };
}]);