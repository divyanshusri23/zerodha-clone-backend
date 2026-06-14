const { Schema,mongoose } = require("mongoose");

const OrdersSchema = new Schema({
  name: String,
  qty: Number,
  price: Number,
  mode: String,
   userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // User Collection का नाम
    required: true
  }
});

module.exports = { OrdersSchema };
