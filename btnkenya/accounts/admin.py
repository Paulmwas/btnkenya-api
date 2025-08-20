from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from django.contrib.auth.models import User
from .models import Profile

class ProfileInline(admin.StackedInline):
    model = Profile
    can_delete = False
    verbose_name_plural = 'Profile'

class UserAdmin(BaseUserAdmin):
    inlines = (ProfileInline,)
    list_display = ('username', 'email', 'first_name', 'last_name', 'get_user_type', 'get_is_approved')
    list_filter = ('profile__user_type', 'profile__is_approved')
    
    def get_user_type(self, obj):
        return obj.profile.user_type
    get_user_type.short_description = 'User Type'
    
    def get_is_approved(self, obj):
        return obj.profile.is_approved
    get_is_approved.short_description = 'Approved'
    get_is_approved.boolean = True

# Re-register UserAdmin
admin.site.unregister(User)
admin.site.register(User, UserAdmin)

@admin.register(Profile)
class ProfileAdmin(admin.ModelAdmin):
    list_display = ('user', 'user_type', 'is_approved', 'created_at')
    list_filter = ('user_type', 'is_approved')
    search_fields = ('user__username', 'user__email', 'user__first_name', 'user__last_name')