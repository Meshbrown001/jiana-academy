from django.contrib import admin
from .models import Student


@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display=("admission_number","full_name","date_of_birth","age","user")
    search_fields=("full_name","admission_number","user__username")
    readonly_fields=("admission_number",)
    
