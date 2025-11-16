
import React from 'react';
import { mockProducts } from '../data/mockData';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

const Products: React.FC = () => {
    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Products</h1>
                <Button>Add New Product</Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {mockProducts.map((product) => (
                    <Card key={product.id} className="overflow-hidden">
                        <CardHeader className="p-0">
                           <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
                        </CardHeader>
                        <CardContent className="p-4">
                            <h3 className="text-lg font-semibold">{product.name}</h3>
                            <p className="text-sm text-muted-foreground">{product.category}</p>
                            <div className="flex justify-between items-center mt-4">
                               <span className="text-xl font-bold text-primary">${product.price.toFixed(2)}</span>
                               <span className={`text-sm font-medium ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                 {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                               </span>
                            </div>
                        </CardContent>
                        <CardFooter className="p-4 pt-0">
                           <Button variant="outline" className="w-full">View Details</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Products;
