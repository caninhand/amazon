from django.db import models


class Product(models.Model):
    name = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='products/')
    affiliate_link = models.URLField(max_length=500)
    price = models.CharField(max_length=50, blank=True, null=True)
    rating = models.FloatField(default=0.0)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return self.name

    def rating_range(self):
        """Returns integer range for star rendering."""
        return range(int(self.rating))

    def empty_stars(self):
        return range(5 - int(self.rating))
