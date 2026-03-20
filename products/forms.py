from django import forms
from .models import Product


class ProductForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = ['name', 'description', 'image', 'affiliate_link', 'price', 'rating', 'featured']
        widgets = {
            'name': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': 'Enter product name',
            }),
            'description': forms.Textarea(attrs={
                'class': 'form-control',
                'placeholder': 'Enter product description',
                'rows': 4,
            }),
            'image': forms.FileInput(attrs={
                'class': 'form-control',
                'accept': 'image/*',
                'id': 'image-upload',
            }),
            'affiliate_link': forms.URLInput(attrs={
                'class': 'form-control',
                'placeholder': 'https://www.amazon.com/...',
            }),
            'price': forms.TextInput(attrs={
                'class': 'form-control',
                'placeholder': '$0.00',
            }),
            'rating': forms.NumberInput(attrs={
                'class': 'form-control',
                'min': '0',
                'max': '5',
                'step': '0.1',
                'placeholder': '4.5',
            }),
            'featured': forms.CheckboxInput(attrs={
                'class': 'form-check-input',
            }),
        }

    def clean_rating(self):
        rating = self.cleaned_data.get('rating')
        if rating is not None:
            if rating < 0 or rating > 5:
                raise forms.ValidationError('Rating must be between 0 and 5.')
        return rating
