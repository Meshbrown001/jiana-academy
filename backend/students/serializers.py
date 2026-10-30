from rest_framework import serializers
from .models import Student


class StudentProfileSerializer(serializers.ModelSerializer):
    age=serializers.ReadOnlyField()
    date_joined=serializers.DateTimeField(source="user.date_joined", read_only=True)


    class Meta:
        model=Student
        fields=["full_name","admission_number","age","date_of_birth","date_joined"]