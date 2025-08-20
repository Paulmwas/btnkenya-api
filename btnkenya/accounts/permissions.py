from rest_framework import permissions

class IsAdminUser(permissions.BasePermission):
    """
    Custom permission to only allow admin users.
    """
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and (
            request.user.is_staff or request.user.profile.user_type == 'admin'
        )

class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Custom permission to only allow owners of an object or admins to edit it.
    """
    
    def has_object_permission(self, request, view, obj):
        # Check if user is admin
        if request.user.is_staff or request.user.profile.user_type == 'admin':
            return True
            
        # Check if user owns the profile
        if hasattr(obj, 'user'):
            return obj.user == request.user
        elif hasattr(obj, 'profile'):
            return obj.profile.user == request.user
        return obj == request.user

class IsAuthorOrAdmin(permissions.BasePermission):
    """
    Custom permission to only allow authors or admins.
    """
    
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and (
            request.user.is_staff or 
            request.user.profile.user_type == 'admin' or 
            (request.user.profile.user_type == 'author' and request.user.profile.is_approved)
        )