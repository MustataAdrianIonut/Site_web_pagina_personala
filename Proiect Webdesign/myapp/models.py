from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    post_date = models.DateField()
    image = models.ImageField(upload_to='posts/')
    paragraph = models.TextField(max_length=1000)
    more_details_for_the_dedicated_page = models.TextField(max_length=1000, default="")


    def __str__(self):
        return self.title
    
class Review(models.Model):
    email = models.EmailField(null=True, blank=True)
    rating = models.IntegerField(null=True, blank=True)
    comment = models.TextField(null=True, blank= True)
    date = models.DateField(auto_now_add=True)

    def update_review(self, email, rating, comment):
        self.email = email
        self.rating = rating
        self.comment = comment
        self.save()

    def __str__(self):
        return f"{self.reviewer_name} - {self.date}"
