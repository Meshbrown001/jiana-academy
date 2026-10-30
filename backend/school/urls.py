from django.urls import path
from . import views

urlpatterns=[
    path('hello/', views.hello, name='hello'),
    path('public/', views.school_public, name='school_public'),
]