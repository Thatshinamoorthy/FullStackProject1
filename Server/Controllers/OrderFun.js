const orders = require("../Models/ordersSchema");

const getFunction = async (req, res) => {
  try {
    const orderData = await orders.find({}).lean();
    return res.status(200).json({
      message: "Orders List",
      data: orderData,
    });
  } catch (error) {
    return res.status(400).json({
      error: error.message,
      data: null,
    });
  }
};

const putFunction = async (req, res) => {
  try {
    const data = req.body;
    const {orderNumber} = req.body;
    if (
      !data?.orderNumber ||
      !data?.customer?.name ||
      !data?.customer?.email ||
      !data?.customer?.phone ||
      !data?.status ||
      !data?.payment?.method
    ) {
      res.status(400).json({
        error: "Invalid or Data is missing!..",
        data: null,
      });
    }
    const updatedDB = await orders.updateOne(
      { orderNumber: orderNumber },
      { $set: req.body }
    );
    res.status(200).json({
      message: "Order Updated Successfully",
      data: updatedDB,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
      data: null,
    });
  }
};

const postFunction = async (req, res) => {
  const {orderNumber,status} = req.body;
  const data = req.body;
  const orderExist = await orders.findOne({ orderNumber });
  if (orderExist) {
    res.status(400).json({
      error: "User Already exist with same OrderNumber..!",
      data: null,
    });
  }
  try {
    if (
      !orderNumber ||
      !data?.customer?.name ||
      !data?.customer?.email ||
      !data?.customer?.phone ||
      !status ||
      !data?.payment?.method
    ) {
      res.status(404).json({
        error: "Data is Missing..!",
        data: null,
      });
    }
    const updatedDB = await orders.insertOne(req.body);
    res.status(200).json({
      message: "Order added Successfully",
      data: updatedDB,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
      data: null,
    });
  }
};

const deleteFunction = async (req, res) => {
  try {
    const { orderNumber } = req.body;
    if (!orderNumber) {
      res.status(404).json({
        error: "Invalid or Data is Missing..!",
        data: null,
      });
    }
    const updatedDB = await orders.deleteOne({ orderNumber: orderNumber });
    res.status(200).json({
      message: "Order deleted successfully!..",
      data: updatedDB,
    });
  } catch (error) {
    res.status(400).json({
      error: error.message,
      data: null,
    });
  }
};
const patchFunction = () => {};

module.exports = {
  getFunction,
  deleteFunction,
  patchFunction,
  postFunction,
  putFunction,
};
