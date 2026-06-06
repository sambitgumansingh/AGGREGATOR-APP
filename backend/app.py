from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from bson import ObjectId
from datetime import datetime
from dotenv import load_dotenv
import os

load_dotenv()

app = Flask(__name__)
CORS(app)

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/priceradar")
client = MongoClient(MONGO_URI)
db = client["priceradar"]

def format_product(product):
    product["_id"] = str(product["_id"])
    return product

@app.route("/")
def home():
    return jsonify({"message": "Price Radar API is running!"})

@app.route("/api/search", methods=["GET"])
def search():
    query = request.args.get("q", "").strip()
    if not query:
        return jsonify([])
    db.recent_searches.insert_one({"query": query, "timestamp": datetime.utcnow()})
    results = db.products.find({
        "$or": [
            {"name": {"$regex": query, "$options": "i"}},
            {"category": {"$regex": query, "$options": "i"}}
        ]
    })
    return jsonify([format_product(p) for p in results])

@app.route("/api/products/<id>", methods=["GET"])
def get_product(id):
    try:
        product = db.products.find_one({"_id": ObjectId(id)})
        if not product:
            return jsonify({"error": "Product not found"}), 404
        return jsonify(format_product(product))
    except Exception as e:
        return jsonify({"error": str(e)}), 400

@app.route("/api/recent", methods=["GET"])
def get_recent():
    recent = db.recent_searches.find().sort("timestamp", -1).limit(10)
    return jsonify([r["query"] for r in recent])

if __name__ == "__main__":
    app.run(debug=True, port=5000)