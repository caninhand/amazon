from django.shortcuts import render, redirect
from django.contrib.auth.decorators import login_required, user_passes_test
from django.contrib.auth import authenticate, login, logout
from django.contrib import messages
from django.core.exceptions import PermissionDenied
from .models import Product
from .forms import ProductForm


# ── Helper ──────────────────────────────────────────────
def admin_check(user):
    """Returns True only for staff accounts."""
    return user.is_staff


# ── Public Views ─────────────────────────────────────────
def home(request):
    """Homepage view – fetches all products and renders the landing page."""
    products = Product.objects.all()
    featured_products = Product.objects.filter(featured=True)
    if not featured_products.exists():
        featured_products = products[:6]
    context = {
        'products': products,
        'featured_products': featured_products,
        'all_products': products[:8],
    }
    return render(request, 'index.html', context)


def login_view(request):
    """Custom login page with modern UI."""
    if request.user.is_authenticated:
        return redirect('home')

    if request.method == 'POST':
        username = request.POST.get('username', '').strip()
        password = request.POST.get('password', '')
        user = authenticate(request, username=username, password=password)

        if user is not None:
            login(request, user)
            messages.success(request, f'Welcome back, {user.username}! 👋')
            next_url = request.GET.get('next', '/')
            return redirect(next_url)
        else:
            messages.error(request, 'Invalid username or password. Please try again.')

    return render(request, 'auth/login.html')


def logout_view(request):
    """Logout and redirect to homepage."""
    if request.user.is_authenticated:
        messages.info(request, 'You have been logged out successfully.')
    logout(request)
    return redirect('home')


# ── Admin-Only Views ─────────────────────────────────────
@login_required
@user_passes_test(admin_check)
def add_product(request):
    """
    Custom admin form to add a new product.
    Requires: logged in AND is_staff=True.
    Non-staff users get a 403 PermissionDenied (→ 403.html).
    """
    if request.method == 'POST':
        form = ProductForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            messages.success(request, 'Product added successfully! 🎉')
            return redirect('add_product')
        else:
            messages.error(request, 'Please correct the errors below.')
    else:
        form = ProductForm()

    return render(request, 'products/add_product.html', {'form': form})
