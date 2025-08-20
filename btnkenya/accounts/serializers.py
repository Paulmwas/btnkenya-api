from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework.validators import UniqueValidator
from .models import Profile

class UserSerializer(serializers.ModelSerializer):
    profile_picture = serializers.SerializerMethodField()
    user_type = serializers.SerializerMethodField()
    is_approved = serializers.SerializerMethodField()
    
    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 
                 'profile_picture', 'user_type', 'is_approved')
        read_only_fields = ('id', 'username')
    
    def get_profile_picture(self, obj):
        if obj.profile.profile_picture:
            return obj.profile.profile_picture.url
        return None
    
    def get_user_type(self, obj):
        return obj.profile.user_type
    
    def get_is_approved(self, obj):
        return obj.profile.is_approved

class RegisterSerializer(serializers.ModelSerializer):
    email = serializers.EmailField(
        required=True,
        validators=[UniqueValidator(queryset=User.objects.all())]
    )
    password = serializers.CharField(
        write_only=True, required=True, validators=[validate_password]
    )
    password2 = serializers.CharField(write_only=True, required=True)
    user_type = serializers.ChoiceField(
        choices=Profile.USER_TYPES, write_only=True, default='reader'
    )
    
    class Meta:
        model = User
        fields = ('username', 'password', 'password2', 'email', 
                 'first_name', 'last_name', 'user_type')
    
    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError(
                {"password": "Password fields didn't match."})
        return attrs
    
    def create(self, validated_data):
        user_type = validated_data.pop('user_type')
        password2 = validated_data.pop('password2')
        
        user = User.objects.create(
            username=validated_data['username'],
            email=validated_data.get('email', ''),
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', '')
        )
        
        user.set_password(validated_data['password'])
        user.save()
        
        # Update profile with user type
        user.profile.user_type = user_type
        user.profile.save()
        
        return user

class ChangePasswordSerializer(serializers.Serializer):
    old_password = serializers.CharField(required=True)
    new_password = serializers.CharField(required=True, validators=[validate_password])
    
    def validate_old_password(self, value):
        user = self.context['request'].user
        if not user.check_password(value):
            raise serializers.ValidationError("Old password is not correct")
        return value

class ProfileUpdateSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', required=False)
    email = serializers.EmailField(source='user.email', required=False)
    first_name = serializers.CharField(source='user.first_name', required=False)
    last_name = serializers.CharField(source='user.last_name', required=False)
    
    class Meta:
        model = Profile
        fields = ('username', 'email', 'first_name', 'last_name', 
                 'bio', 'profile_picture', 'user_type')
        read_only_fields = ('user_type',)
    
    def update(self, instance, validated_data):
        user_data = validated_data.pop('user', {})
        user = instance.user
        
        # Update user fields
        for attr, value in user_data.items():
            setattr(user, attr, value)
        user.save()
        
        # Update profile fields
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        
        return instance

class AuthorApprovalSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source='user.username', read_only=True)
    email = serializers.EmailField(source='user.email', read_only=True)
    first_name = serializers.CharField(source='user.first_name', read_only=True)
    last_name = serializers.CharField(source='user.last_name', read_only=True)
    
    class Meta:
        model = Profile
        fields = ('id', 'username', 'email', 'first_name', 'last_name', 
                 'bio', 'is_approved', 'user_type', 'created_at')
    
    def update(self, instance, validated_data):
        # Only allow updating is_approved field
        instance.is_approved = validated_data.get('is_approved', instance.is_approved)
        instance.save()
        return instance