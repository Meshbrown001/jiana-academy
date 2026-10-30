from django.contrib import admin
from .models import SchoolInfo


@admin.register(SchoolInfo)
class SchoolInfoAdmin(admin.ModelAdmin):
    list_display=("name","location","phone","email")


    def has_add_permission(self, request):
        return not SchoolInfo.objects.exists()

