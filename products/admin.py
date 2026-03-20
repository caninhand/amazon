from django.contrib import admin
from django.utils.html import mark_safe
from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'price', 'rating', 'featured', 'image_preview', 'created_at')
    search_fields = ('name',)
    list_filter = ('rating', 'featured')
    list_editable = ('featured',)
    readonly_fields = ('image_preview', 'created_at')
    fieldsets = (
        ('Product Info', {
            'fields': ('name', 'description', 'price', 'rating', 'featured', 'affiliate_link')
        }),
        ('Image', {
            'fields': ('image', 'image_preview')
        }),
        ('Timestamps', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )

    def image_preview(self, obj):
        if obj.image:
            return mark_safe(
                f'<img src="{obj.image.url}" style="max-height:120px; max-width:200px; '
                f'border-radius:8px; object-fit:cover;" />'
            )
        return '(No image)'
    image_preview.short_description = 'Preview'
