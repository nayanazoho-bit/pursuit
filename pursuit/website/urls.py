from django.urls import path
from . import views 


urlpatterns = [
    path('', views.index, name='index'),

    path('login/', views.user_login, name='login'),


    path('register/', views.signup, name='register'),


    path('logout/', views.user_logout, name='logout'),

    path('dashboard/', views.dashboard, name='dashboard'),

    path('analyse/', views.analyse, name='analyse'),

    path('company_verification/', views.company_verification, name='company_verification'),

    path('recruiter_verification/', views.recruiter_verification, name='recruiter_verification'),
    

    path('analyse_history/', views.analyse_history, name='analyse_history'),

    path('profile/', views.profile, name='profile'),

     ]