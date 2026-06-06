from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/priceradar")
db = client["priceradar"]

products = [
    {
        "name": "iPhone 15 128GB",
        "category": "Smartphones",
        "image": "https://placehold.co/300x300?text=iPhone+15",
        "description": "Apple iPhone 15 with A16 Bionic chip.",
        "prices": [
            {"store": "Amazon", "price": 79999, "available": True, "url": "https://amazon.in"},
            {"store": "Flipkart", "price": 77999, "available": True, "url": "https://flipkart.com"},
            {"store": "Croma", "price": 80999, "available": False, "url": "https://croma.com"},
        ]
    },
    {
        "name": "Samsung Galaxy S24",
        "category": "Smartphones",
        "image": "https://placehold.co/300x300?text=Galaxy+S24",
        "description": "Samsung Galaxy S24 with Snapdragon 8 Gen 3.",
        "prices": [
            {"store": "Amazon", "price": 74999, "available": True, "url": "https://amazon.in"},
            {"store": "Flipkart", "price": 72999, "available": True, "url": "https://flipkart.com"},
            {"store": "Reliance Digital", "price": 75499, "available": True, "url": "https://reliancedigital.in"},
        ]
    },
    {
        "name": "Sony WH-1000XM5",
        "category": "Headphones",
        "image": "https://placehold.co/300x300?text=Sony+XM5",
        "description": "Industry-leading noise cancelling headphones.",
        "prices": [
            {"store": "Amazon", "price": 28999, "available": True, "url": "https://amazon.in"},
            {"store": "Flipkart", "price": 27499, "available": True, "url": "https://flipkart.com"},
            {"store": "Croma", "price": 29999, "available": True, "url": "https://croma.com"},
        ]
    }
]

db.products.insert_many(products)
print("✅ Sample products inserted!")