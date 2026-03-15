from django.shortcuts import render
from .models import Post, Review
from django.shortcuts import get_object_or_404, redirect
from .forms import ReviewForm
from django.shortcuts import redirect


def home(request):
    posts = Post.objects.all()
    reviews=Review.objects.all().order_by('-date')
    return render(request, 'myapp/index.html', {'posts': posts, 'reviews':reviews})

def about(request):
    return render(request, 'myapp/about.html')

def form(request):
    return render(request, 'myapp/form.html')

def chatbot(request):
    return render(request, 'myapp/chatbot.html')

def gallery(request):
    return render(request, 'myapp/gallery.html')  

def post_detail(request, post_id):
    post = get_object_or_404(Post, pk=post_id)
    return render(request, 'myapp/post_detail.html', {'post': post})

def submit_review(request):
    if request.method == 'POST':
        form = ReviewForm(request.POST)
        if form.is_valid():
            form.save()
            return redirect('home')  
    else:
        form = ReviewForm()
    return render(request, 'myapp/submit_review.html', {'form': form})

def update_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)

    if request.method == 'POST':
        form = ReviewForm(request.POST, instance=review)
        if form.is_valid():
            form.save()
            return redirect('home')  # revine la homepage după salvare
    else:
        form = ReviewForm(instance=review)
    return render(request, 'myapp/update_review.html', {'form': form})

def delete_review(request, review_id):
    review = get_object_or_404(Review, pk=review_id)

    if request.method == 'POST':
        review.delete()
        return redirect('home')
    return render(request, 'myapp/delete_review.html', {'review': review})