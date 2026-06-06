from flask import Blueprint, jsonify
from pymongo import MongoClient
from bson import ObjectId
from config import MONGO_URI
def format_product(product):
    product["_id"] = str(product["_id"])
    return product

products_bp = Blueprint("products", __name__)
client = MongoClient(MONGO_URI)
db = client["priceradar"]

@products_bp.route("/products/<id>", methods=["GET"])
def get_product(id):
    try:
        product = db.products.find_one({"_id": ObjectId(id)})
        if not product:
            return jsonify({"error": "Product not found"}), 404
        return jsonify(format_product(product))
    except Exception as e:
        return jsonify({"error": str(e)}), 400