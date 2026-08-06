from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin_django/', admin.site.urls), # Avoid conflicting name space with client portal routes
    path('api/whmcs/', include('whmcs_mock.urls')),
]
