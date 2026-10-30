import uuid

from django.contrib.auth import get_user_model, password_validation
from django.db import transaction
from django.utils import timezone
from rest_framework import serializers

from students.models import Student

User = get_user_model()


class RegisterSerializer(serializers.Serializer):
    full_name = serializers.CharField(max_length=150)
    date_of_birth = serializers.DateField()
    password = serializers.CharField(write_only=True)


    def validate_password(self, value):
        password_validation.validate_password(value)
        return value


    def validate_date_of_birth(self, value):
        if value >= timezone.localdate():
            raise serializers.ValidationError("The date of birth must be in the past.")
        return value


    def create(self,validated_data):
        with transaction.atomic():
            user = User.objects.create_user(
                username= f"temp-{uuid.uuid4().hex}",
                password= validated_data["password"],

            )
            student = Student.objects.create(
                user=user,
                full_name = validated_data["full_name"],
                date_of_birth = validated_data["date_of_birth"],
            )

            user.username=student.admission_number
            user.save(update_fields=["username"])
        return student
