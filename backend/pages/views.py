from django.shortcuts import render, redirect
from django.contrib import messages
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError


def dashboard(request):
    return render(request, 'dashboard.html')


def login_page(request):
    return render(request, 'login.html')


def register_page(request):
    if request.method == 'POST':
        full_name = request.POST.get('full_name', '').strip()
        username = request.POST.get('username', '').strip()
        email = request.POST.get('email', '').strip()
        password = request.POST.get('password', '')
        confirm_password = request.POST.get('confirm_password', '')

        print("REGISTRATION DATA:", {
            "full_name": full_name,
            "username": username,
            "email": email,
            "password_received": bool(password),
            "confirm_password_received": bool(confirm_password)
        })

        if not all([full_name, username, email, password, confirm_password]):
            messages.error(request, 'Please fill in all fields.')

        elif password != confirm_password:
            messages.error(request, 'Passwords do not match.')

        elif User.objects.filter(username__iexact=username).exists():
            messages.error(request, 'Username already exists.')

        elif User.objects.filter(email__iexact=email).exists():
            messages.error(request, 'Email is already registered.')

        else:
            try:
                validate_password(password)

                name_parts = full_name.split()

                User.objects.create_user(
                    username=username,
                    email=email,
                    password=password,
                    first_name=name_parts[0],
                    last_name=' '.join(name_parts[1:])
                )

                messages.success(
                    request,
                    'Account created successfully. Please sign in.'
                )

                return redirect('login')

            except ValidationError as error:
                for message in error.messages:
                    messages.error(request, message)

    return render(request, 'register.html')


def analyse_job(request):
    return render(request, 'analyse_job.html')


def company_verification(request):
    return render(request, 'company_verification.html')


def recruiter_verification(request):
    return render(request, 'recruiter_verification.html')


def history(request):
    return render(request, 'history.html')


def profile(request):
    return render(request, 'profile.html')