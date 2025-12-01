


export interface Iproduct{
    productName: string;
    productDescription: string;
    productType: "Catlog" | "Product"  // type literial ch uninen bnvlay aahe
}

enum ProductType{
    catlog = "Catlog",
    Product = "Product"
}