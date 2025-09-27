from django.urls import path
from . import views

urlpatterns = [
    path('movies/', views.MovieListView.as_view(), name='movie-list'),
    path('movies/<int:pk>/', views.MovieDetailView.as_view(), name='movie-detail'),
    path('showtimes/', views.ShowtimeListView.as_view(), name='showtime-list'),
    path('showtimes/<int:pk>/', views.ShowtimeDetailView.as_view(), name='showtime-detail'),
]