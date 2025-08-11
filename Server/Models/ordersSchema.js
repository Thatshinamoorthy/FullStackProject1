const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required:true
    },

    customer: {
      name: {
        type: String,
        required: true,
      },
      email: {
        type: String,
        required: true,
      },
      phone: {
        type: String,
        required: true,
      },
      address: {
        street: String,
        city: String,
        zip: String,
      },
    },

    items: [
      {
        productId: {
          type: String,
        },
        name: String,
        quantity: {
          type: Number,
          default: 1,
        },
        price: {
          type: Number,
        },
        category: String,
      },
    ],

    orderDate: {
      type: Date,
      default: Date.now,
    },

    status: {
      type: String,
      enum: ["processing", "shipped", "delivered", "cancelled"],
      default: "processing",
    },

    payment: {
      method: String,
      transactionId: String,
      paid: {
        type: Boolean,
        default: false,
      },
    },

    tags: [String],

    discount: {
      type: {
        type: String,
        enum: ["flat", "percentage"],
      },
      value: Number,
    },
  }
);

module.exports = mongoose.model("Orders", orderSchema);
