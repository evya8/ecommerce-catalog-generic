from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db import transaction
from .models import Order, OrderItem
from cart.models import Cart
from .serializers import OrderSerializer, OrderCreateSerializer


class OrderViewSet(viewsets.ModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Order.objects.filter(user=self.request.user)
    
    def get_serializer_class(self):
        if self.action == 'create':
            return OrderCreateSerializer
        return OrderSerializer
    
    @transaction.atomic
    def create(self, request):
        # Check if user has items in cart
        try:
            cart = Cart.objects.get(user=request.user)
            if not cart.items.exists():
                return Response(
                    {'error': 'Your cart is empty'}, 
                    status=status.HTTP_400_BAD_REQUEST
                )
        except Cart.DoesNotExist:
            return Response(
                {'error': 'Your cart is empty'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = self.get_serializer(data=request.data)
        if serializer.is_valid():
            # Calculate total amount
            total_amount = cart.total_amount
            
            # Check stock availability for all items
            for cart_item in cart.items.all():
                if cart_item.product.stock < cart_item.quantity:
                    return Response(
                        {'error': f'Insufficient stock for {cart_item.product.title}'}, 
                        status=status.HTTP_400_BAD_REQUEST
                    )
            
            # Create order
            order = serializer.save(
                user=request.user,
                total_amount=total_amount
            )
            
            # Create order items and update stock
            for cart_item in cart.items.all():
                OrderItem.objects.create(
                    order=order,
                    product=cart_item.product,
                    quantity=cart_item.quantity,
                    price=cart_item.product.price
                )
                
                # Update product stock
                cart_item.product.stock -= cart_item.quantity
                cart_item.product.save()
            
            # Clear cart
            cart.items.all().delete()
            
            return Response(
                OrderSerializer(order).data, 
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    @action(detail=True, methods=['post'])
    def cancel(self, request, pk=None):
        order = self.get_object()
        
        if order.status not in ['pending', 'confirmed']:
            return Response(
                {'error': 'Cannot cancel order in current status'}, 
                status=status.HTTP_400_BAD_REQUEST
            )
        
        # Restore stock
        for order_item in order.items.all():
            order_item.product.stock += order_item.quantity
            order_item.product.save()
        
        order.status = 'cancelled'
        order.save()
        
        return Response(OrderSerializer(order).data)
    
    def update(self, request, *args, **kwargs):
        # Only allow status updates by admin
        if not request.user.is_staff:
            return Response(
                {'error': 'Permission denied'}, 
                status=status.HTTP_403_FORBIDDEN
            )
        return super().update(request, *args, **kwargs)
