from flask import Blueprint, request, jsonify
from pymongo import MongoClient
from config import MONGO_URI
from datetime import datetime

def format_product(product):
    product["_id"] = str(product["_id"])
    return product

search_bp = Blueprint("search", __name__)
client = MongoClient(MONGO_URI)
db = client["priceradar"]

@search_bp.route("/search", methods=["GET"])
def search():
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify([])

    # Save to recent searches
    db.recent_searches.insert_one({
        "query": query,
        "timestamp": datetime.utcnow()
    })

    # Case-insensitive search on name or category
    results = db.products.find({
        "$or": [
            {"name": {"$regex": query, "$options": "i"}},
            {"category": {"$regex": query, "$options": "i"}}
        ]
    })

    return jsonify([format_product(p) for p in results])