
from django.db import models


class SchoolInfo(models.Model):
    name = models.CharField(max_length=200)
    motto = models.CharField(max_length=255, blank=True)
    vision = models.CharField(blank=True, default="")
    location = models.CharField(max_length=200)
    phone = models.CharField(max_length=20)
    email = models.EmailField()
    about = models.TextField(blank=True)

    class Meta:
        verbose_name = "School information"
        verbose_name_plural = "School information"

    def __str__(self):
        return self.name
