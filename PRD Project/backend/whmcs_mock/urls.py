from django.urls import path
from .views import (
    RegisterView, 
    LoginView, 
    DomainSearchView, 
    ClientDashboardView, 
    BlogKbSyncView, 
    ContactView,
    RazorpayCreateOrderView,
    RazorpayVerifyView,
    ClientServicesView
)

urlpatterns = [
    path('client/register/', RegisterView.as_view(), name='register'),
    path('client/login/', LoginView.as_view(), name='login'),
    path('domains/search/', DomainSearchView.as_view(), name='domain_search'),
    path('client/dashboard/', ClientDashboardView.as_view(), name='dashboard_stats'),
    path('client/services/', ClientServicesView.as_view(), name='client_services'),
    path('blog_kb/sync/', BlogKbSyncView.as_view(), name='blog_kb_sync'),
    path('contact/messages/', ContactView.as_view(), name='contact_message'),
    
    # Razorpay payment routes
    path('payment/razorpay/create-order/', RazorpayCreateOrderView.as_view(), name='payment_create_order'),
    path('payment/razorpay/verify/', RazorpayVerifyView.as_view(), name='payment_verify'),
]
