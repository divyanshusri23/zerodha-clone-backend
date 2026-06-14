const {
  Signup,
  Login,
  allHoldings,
  allPositions,
  allOrders,
  newOrder
} = require("../Controllers/AuthController");
const router = require("express").Router();
const { userVerification } = require("../AuthMiddleware");
const verifyToken = require("../AuthToken.js");



router.post('/',userVerification)
router.post("/signup",Signup);
router.post("/login",Login);



router.get("/allholdings", verifyToken,allHoldings);

router.get("/allpositions", verifyToken, allPositions);

router.post("/neworder" ,verifyToken,  newOrder);

router.get("/allorders",verifyToken,  allOrders);

module.exports = router;
