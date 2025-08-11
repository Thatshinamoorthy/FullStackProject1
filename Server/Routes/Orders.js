const express = require('express');
const router = express.Router();
const { getFunction,postFunction,putFunction,deleteFunction } = require('../Controllers/OrderFun');

router.get('/get-order', getFunction);
router.put('/put-order',putFunction);
router.post('/post-order',postFunction);
// router.patch('/patch-order')
router.delete('/delete-order',deleteFunction);

module.exports = router;
