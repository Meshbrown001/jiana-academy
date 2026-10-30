from django.conf import settings
from django.db import models
from django.utils import timezone


class Student(models.Model):
    user= models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="student",

    )
    full_name= models.CharField(max_length=150)
    date_of_birth=models.DateField()
    admission_number=models.CharField(
        max_length=20,
        unique=True,
        null=True,
        blank=True,
    )

    def __str__(self):
        return f" {self.admission_number} - {self.full_name}"

    @property
    def age(self):
        today = timezone.localdate()
        born=self.date_of_birth
        had_birthday = (today.month,today.day) >=(born.month, born.day)
        return today.year-born.year - (0 if had_birthday else 1)


    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        if not self.admission_number:
            year = timezone.localdate().year
            self.admission_number = f"JA-{year}-{self.pk:04d}"
            super().save(update_fields=["admission_number"])