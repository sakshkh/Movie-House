from django.urls import path
from . import views

urlpatterns = [
    path('payment/', views.process_payment, name='process_payment'),
    path('payment/status/', views.payment_status, name='payment_status'),
]