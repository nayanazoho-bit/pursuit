from django.urls import path
from . import views

urlpatterns = [
    path('', views.login_page, name='home'),

   
    path('login/', views.login_page, name='login'),
    path('register/', views.register_page, name='register'),

   
    path('dashboard/', views.dashboard, name='dashboard'),

   
    path('analyse-job/', views.analyse_job, name='analyse_job'),
    path('company-verification/', views.company_verification, name='company_verification'),
    path('recruiter-verification/', views.recruiter_verification, name='recruiter_verification'),
    path('history/', views.history, name='history'),
    path('profile/', views.profile, name='profile'),
]