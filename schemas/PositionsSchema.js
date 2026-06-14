const { Schema,mongoose } = require("mongoose");

const PositionsSchema = new Schema({
  product: String,
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String,
  day: String,
  isLoss: Boolean,
   userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // User Collection का नाम
    required: true
  }
});

module.exports = { PositionsSchema };
